const test = require("node:test");
const assert = require("node:assert/strict");
const Exchange = require("../../src/models/exchange.model");

function getValidationError(doc) {
  return doc.validateSync();
}

test("Exchange: valida un documento correcto", () => {
  const exchange = new Exchange({
    name: "Binance",
    country: "Malta",
    exchangeType: "CEX",
    status: "ACTIVE",
    makerFee: 0.1,
    takerFee: 0.12,
    trustScore: 95,
    supportsMargin: true
  });

  const error = getValidationError(exchange);

  assert.equal(error, undefined);
});

test("Exchange: aplica valores por defecto en status y trustScore", () => {
  const exchange = new Exchange({
    name: "Kraken",
    country: "USA",
    exchangeType: "CEX",
    makerFee: 0.16,
    takerFee: 0.26
  });

  const error = getValidationError(exchange);

  assert.equal(error, undefined);
  assert.equal(exchange.status, "ACTIVE");
  assert.equal(exchange.trustScore, 50);
  assert.equal(exchange.supportsMargin, false);
});

test("Exchange: falla si falta name (negativa)", () => {
  const exchange = new Exchange({
    country: "Malta",
    exchangeType: "CEX",
    makerFee: 0.1,
    takerFee: 0.12
  });

  const error = getValidationError(exchange);

  assert.ok(error);
  assert.equal(error.name, "ValidationError");
  assert.ok(error.errors.name);
  assert.equal(error.errors.name.kind, "required");
});

test("Exchange: falla si exchangeType no pertenece al enum (negativa)", () => {
  const exchange = new Exchange({
    name: "Uniswap",
    country: "USA",
    exchangeType: "AMM",
    makerFee: 0,
    takerFee: 0.3
  });

  const error = getValidationError(exchange);

  assert.ok(error);
  assert.ok(error.errors.exchangeType);
  assert.equal(error.errors.exchangeType.kind, "enum");
});

test("Exchange: falla si makerFee es negativo (negativa)", () => {
  const exchange = new Exchange({
    name: "Coinbase",
    country: "USA",
    exchangeType: "CEX",
    makerFee: -0.1,
    takerFee: 0.5
  });

  const error = getValidationError(exchange);

  assert.ok(error);
  assert.ok(error.errors.makerFee);
  assert.equal(error.errors.makerFee.kind, "min");
});

test("Exchange: falla si trustScore supera 100 (negativa)", () => {
  const exchange = new Exchange({
    name: "Bitstamp",
    country: "Luxembourg",
    exchangeType: "CEX",
    makerFee: 0.2,
    takerFee: 0.3,
    trustScore: 101
  });

  const error = getValidationError(exchange);

  assert.ok(error);
  assert.ok(error.errors.trustScore);
  assert.equal(error.errors.trustScore.kind, "max");
});
