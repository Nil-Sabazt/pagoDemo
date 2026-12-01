# PagoDemo

Pasarela de pago simulada con checkout y panel administrativo.

## Requisitos

Node.js 18+ y npm.

## Instalación

```bash
npm install
npm start
```

Abre <http://localhost:3001> para el checkout y <http://localhost:3001/admin.html> para administración.

Modo desarrollo:

```bash
npm run dev
```

## Pruebas

1. Escribe nombre y correo ficticios.
2. Elige Tarjeta demo, Billetera o Yape simulado.
3. Selecciona Aprobado, Rechazado o Cancelado.
4. Pulsa Simular pago.
5. Consulta el comprobante y el historial administrativo.

## API

- GET `/api/config`
- POST `/api/payments`
- GET `/api/admin/transactions`
- GET `/api/admin/stats`
- DELETE `/api/admin/transactions`

Las transacciones se guardan en `data/transactions.json`.

## Seguridad y limitaciones

Este proyecto no es Mercado Pago ni está afiliado a esa empresa. No procesa cargos, transferencias ni pagos reales. No solicita ni guarda números de tarjeta, CVV, PIN, contraseñas o credenciales bancarias. Los estados de pago se eligen para probar el flujo. El panel administrativo no tiene autenticación y es exclusivamente local/demostrativo; no debe exponerse públicamente. Para pagos reales se necesita integrar un proveedor oficial desde el backend, proteger credenciales, verificar webhooks, implementar autenticación y cumplir los requisitos legales y de seguridad aplicables.

## Personalización

Modifica la constante `PRODUCTS` en `server.js` para cambiar artículos y precios.
