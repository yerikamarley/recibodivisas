/**
 * server.js - Versión sin usar FreeCurrencyAPI.
 * Usa tasas hardcodeadas definidas en `HARDCODED_RATES`.
 */

const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('Iniciando servidor (modo NO-API)');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Tasas hardcodeadas: valor de 1 USD en moneda local.
const HARDCODED_RATES = {
  EUR: 0.95,
  ARS: 400.0,
  BOB: 6.92,
  BRL: 5.28,
  CAD: 1.38,
  CLP: 950.0,
  CNY: 7.11,
  COP: 4800.0,
  CRC: 540.0,
  CZK: 20.5,
  DKK: 6.32,
  DOP: 55.0,
  EGP: 30.0,
  USD: 1.0,
  GTQ: 7.8,
  HNL: 24.0,
  INR: 83.0,
  IDR: 15600.0,
  ILS: 3.7,
  JPY: 150.0,
  KES: 150.0,
  MYR: 4.5,
  MXN: 18.0,
  NOK: 11.0,
  PEN: 3.7,
  PHP: 56.0,
  PLN: 4.3,
  GBP: 0.80,
  RON: 4.6,
  RUB: 95.0,
  SAR: 3.75,
  ZAR: 19.0,
  KRW: 1400.0,
  SEK: 11.2,
  CHF: 0.89,
  TWD: 31.0,
  THB: 35.0,
  TRY: 31.0,
  AED: 3.67,
  UYU: 38.0,
  VND: 24000.0
};

app.post('/api/convert', (req, res) => {
  const { amountUsd, currency } = req.body;
  console.log('Solicitud /api/convert:', req.body);
  if (amountUsd === undefined || !currency) {
    return res.status(400).json({ error: 'Parámetros faltantes' });
  }
  const rate = HARDCODED_RATES[currency];
  if (rate === undefined) {
    return res.status(400).json({ error: 'Moneda no soportada', currency });
  }
  const converted = Number(amountUsd) * Number(rate);
  return res.json({ rate, converted });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
