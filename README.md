# Mongo Crypto - Actividad 1

Aplicacion Express + MongoDB (Mongoose) sobre **crypto arbitrage bots**.

## 1. Requisitos tecnicos

- 3 modelos:
  - `Token`
  - `Exchange`
  - `ArbitragePair`
- CRUD completo para cada modelo.
- Relacion 1:N:
  - Un `Token` puede estar en muchos `ArbitragePair` (lado N con `ObjectId` en `ArbitragePair`).
  - Se usa `populate` en endpoints de `ArbitragePair` para devolver informacion enriquecida de `token`, `buyExchange` y `sellExchange`.
- Validaciones con mensajes personalizados en esquemas Mongoose.

## 2. Instalacion y ejecucion

```bash
npm install
cp .env.example .env
npm run dev
```

Si usas PowerShell en Windows:

```powershell
Copy-Item .env.example .env
npm run dev
```

## 3. Endpoints

Base URL: `http://localhost:3000/api`

### Tokens

- `POST /tokens`
- `GET /tokens`
- `GET /tokens/:id`
- `PUT /tokens/:id`
- `DELETE /tokens/:id`

### Exchanges

- `POST /exchanges`
- `GET /exchanges`
- `GET /exchanges/:id`
- `PUT /exchanges/:id`
- `DELETE /exchanges/:id`

### Arbitrage Pairs

- `POST /arbitrage-pairs`
- `GET /arbitrage-pairs` (con `populate`)
- `GET /arbitrage-pairs/:id` (con `populate`)
- `PUT /arbitrage-pairs/:id`
- `DELETE /arbitrage-pairs/:id`

## 4. Ejemplos de payload

### Crear token

```json
{
  "symbol": "BTC",
  "name": "Bitcoin",
  "blockchain": "Other",
  "riskLevel": "LOW",
  "decimals": 8,
  "isStablecoin": false,
  "isActive": true
}
```

### Crear exchange

```json
{
  "name": "Binance",
  "country": "Malta",
  "exchangeType": "CEX",
  "status": "ACTIVE",
  "makerFee": 0.1,
  "takerFee": 0.12,
  "supportsMargin": true,
  "trustScore": 95
}
```

### Crear arbitrage pair

```json
{
  "token": "OBJECT_ID_DE_TOKEN",
  "buyExchange": "OBJECT_ID_DE_EXCHANGE_A",
  "sellExchange": "OBJECT_ID_DE_EXCHANGE_B",
  "pairLabel": "BTC/USDT",
  "mode": "SPOT",
  "status": "OPEN",
  "spreadPercentage": 1.5,
  "minVolumeUsd": 250,
  "maxExecutionTimeMs": 4000,
  "isEnabled": true,
  "validUntil": "2026-12-31T23:59:59.000Z"
}
```

## 5. Resumen de requisitos de campos (actividad)

- Tipos:
  - String: varios (`symbol`, `name`, `country`, `pairLabel`, etc.)
  - Enum: varios (`blockchain`, `riskLevel`, `exchangeType`, `status`, `mode`)
  - Number: varios (`decimals`, `makerFee`, `takerFee`, `spreadPercentage`, etc.)
  - Boolean: varios (`isStablecoin`, `isActive`, `supportsMargin`, `isEnabled`)
  - Date: varios (`launchDate`, `listedAt`, `lastScannedAt`, `validUntil`)
- Reglas:
  - `required`: multiples campos en los 3 modelos.
  - `default`: multiples campos en los 3 modelos.
  - `min/max` y `minlength/maxlength`: multiples campos en los 3 modelos.
  - Todas con mensajes personalizados.
