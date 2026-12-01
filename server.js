const express=require("express"),
helmet=require("helmet"),
fs=require("fs"),
path=require("path"),
crypto=require("crypto");
const app=express(),
PORT=process.env.PORT||3001,
DIR=path.join(__dirname,"data"),
FILE=path.join(DIR,"transactions.json");
app.use(helmet({contentSecurityPolicy:false}));
app.use(express.json({limit:"20kb"}));
app.use(express.static(path.join(__dirname,"public")));
const PRODUCTS=[{id:"taladro",name:"Taladro inalámbrico 20V",price:39.90,quantity:1},{id:"caja",name:"Caja de herramientas",price:10,quantity:1}];
function read(){
    if(!fs.existsSync(DIR))fs.mkdirSync(DIR,{recursive:true});
    if(!fs.existsSync(FILE))fs.writeFileSync(FILE,"[]");
    try{return JSON.parse(fs.readFileSync(FILE,"utf8"))}
    catch{return []}
}
function write(x){if(!fs.existsSync(DIR))fs.mkdirSync(DIR,{recursive:true});
fs.writeFileSync(FILE,JSON.stringify(x,null,2))}
const clean=(x,n)=>String(x||"").trim().replace(/[<>]/g,"").slice(0,n);
app.get("/api/config",(_,r)=>r.json({brand:"PagoDemo",currency:"EUR",products:PRODUCTS,demoOnly:true}));
app.post("/api/payments",(q,r)=>{const name=clean(q.body?.customer?.name,80),email=clean(q.body?.customer?.email,120),method=q.body?.method,scenario=q.body?.scenario;
if(name.length<2)return r.status(400).json({error:"Introduce un nombre válido."});
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return r.status(400).json({error:"Introduce un correo válido."});
if(!["card","wallet","yape"].includes(method))return r.status(400).json({error:"Método no válido."});
if(!["approved","rejected","cancelled"].includes(scenario))return r.status(400).json({error:"Escenario no válido."});
const now=new Date(),amount=Number(PRODUCTS.reduce((s,p)=>s+p.price*p.quantity,0).toFixed(2));
const payment={id:crypto.randomUUID(),operation:"DEMO-"+now.toISOString().replace(/\D/g,"").slice(0,14)+"-"+crypto.randomBytes(2).toString("hex").toUpperCase(),customer:{name,email},method,status:scenario,amount,currency:"EUR",items:PRODUCTS,createdAt:now.toISOString(),environment:"DEMO"};
const all=read();all.unshift(payment);write(all.slice(0,500));
r.status(201).json({message:scenario==="approved"?"Pago de demostración aprobado.":scenario==="rejected"?"Pago de demostración rechazado.":"Operación cancelada.",payment})});
app.get("/api/admin/transactions",(_,r)=>r.json({transactions:read()}));
app.get("/api/admin/stats",(_,r)=>{const a=read(),ok=a.filter(x=>x.status==="approved");r.json({count:a.length,approved:ok.length,rejected:a.filter(x=>x.status==="rejected").length,cancelled:a.filter(x=>x.status==="cancelled").length,volume:Number(ok.reduce((s,x)=>s+x.amount,0).toFixed(2))})});
app.delete("/api/admin/transactions",(_,r)=>{write([]);r.json({message:"Historial reiniciado."})});
app.get("*",(_,r)=>r.sendFile(path.join(__dirname,"public","index.html")));
read();app.listen(PORT,()=>console.log(`PagoDemo: http://localhost:${PORT} | SOLO DEMO, sin cargos reales`));