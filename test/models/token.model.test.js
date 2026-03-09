const test = require("node:test");
const assert = require("node:assert/strict");
const Token = require("../../src/models/token.model");

function getValidationError(doc) {
  return doc.validateSync();
}

test("Token: valida un documento correcto", () => {
  const token = new Token({
    symbol: "btc",
    name: "Bitcoin",
    blockchain: "Other",
    riskLevel: "LOW",
    decimals: 8,
    isStablecoin: false,
    isActive: true
  });

  const error = getValidationError(token);

  assert.equal(error, undefined);
  assert.equal(token.symbol, "BTC");
});

test("Token: aplica valores por defecto en riskLevel e isActive", () => {
  const token = new Token({
    symbol: "USDT",
    name: "Tether",
    blockchain: "Ethereum",
    decimals: 6
  });

  const error = getValidationError(token);

  assert.equal(error, undefined);
  assert.equal(token.riskLevel, "MEDIUM");
  assert.equal(token.isActive, true);
  assert.equal(token.isStablecoin, false);
});

test("Token: falla si falta symbol (negativa)", () => {
  const token = new Token({
    name: "Bitcoin",
    blockchain: "Other",
    decimals: 8
  });

  const error = getValidationError(token);

  assert.ok(error);
  assert.equal(error.name, "ValidationError");
  assert.ok(error.errors.symbol);
  assert.equal(error.errors.symbol.kind, "required");
});

test("Token: falla con symbol invalido por formato (negativa)", () => {
  const token = new Token({
    symbol: "BTC-1",
    name: "Bitcoin",
    blockchain: "Other",
    decimals: 8
  });

  const error = getValidationError(token);

  assert.ok(error);
  assert.ok(error.errors.symbol);
  assert.equal(error.errors.symbol.kind, "regexp");
});

test("Token: falla con blockchain fuera del enum (negativa)", () => {
  const token = new Token({
    symbol: "BTC",
    name: "Bitcoin",
    blockchain: "Avalanche",
    decimals: 8
  });

  const error = getValidationError(token);

  assert.ok(error);
  assert.ok(error.errors.blockchain);
  assert.equal(error.errors.blockchain.kind, "enum");
});

test("Token: falla con decimals por encima del maximo (negativa)", () => {
  const token = new Token({
    symbol: "BTC",
    name: "Bitcoin",
    blockchain: "Other",
    decimals: 31
  });

  const error = getValidationError(token);

  assert.ok(error);
  assert.ok(error.errors.decimals);
  assert.equal(error.errors.decimals.kind, "max");
});
