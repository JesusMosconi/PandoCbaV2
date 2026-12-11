import test from "node:test";
import assert from "node:assert/strict";
import { validarEntrada } from "../src/services/compras.js";

const entrada = (lineas) => ({ proveedorId: 1, fechaCompra: "2026-12-01",
  fechaRecepcion: "2026-12-02", lineas });
const linea = { varianteId: 2, cantidad: 0, cantidadEsperada: 3, costoUnitario: "100.00" };

test("un borrador registra faltante total en una línea sin exigir unidades recibidas allí", () => {
  assert.doesNotThrow(() => validarEntrada(entrada([linea])));
  assert.doesNotThrow(() => validarEntrada(entrada([{ ...linea, cantidad: 2, cantidadEsperada: 3 }])));
});

test("rechaza cantidades negativas, fraccionarias y esperadas no numéricas", () => {
  for (const cambios of [
    { cantidad: -1 }, { cantidad: 1.5 }, { cantidadEsperada: -1 },
    { cantidadEsperada: 1.5 }, { cantidadEsperada: "3" },
  ]) {
    assert.throws(() => validarEntrada(entrada([{ ...linea, ...cambios }])),
      (error) => error.codigo === "ENTRADA_INVALIDA");
  }
});

test("clientes anteriores pueden omitir cantidad esperada", () => {
  assert.doesNotThrow(() => validarEntrada(entrada([{ varianteId: 2, cantidad: 3,
    costoUnitario: "100.00" }])));
});

test("un pedido guarda fecha esperada, cantidad encargada y costo sin recepción real", () => {
  assert.doesNotThrow(() => validarEntrada({ proveedorId: 1, fechaCompra: "2026-12-01",
    fechaEsperada: "2026-12-08", lineas: [{ varianteId: 2, cantidadEsperada: 3,
      costoUnitario: "100.00" }] }));
});

test("la recepción real no puede ser anterior al pedido", () => {
  assert.throws(() => validarEntrada({ proveedorId: 1, fechaCompra: "2026-12-08",
    fechaEsperada: "2026-12-10", fechaRecepcion: "2026-12-07",
    lineas: [linea] }), (error) => error.codigo === "ENTRADA_INVALIDA");
});

test("la revisión admite falladas separadas de las aptas, pero no cantidades inválidas", () => {
  const pedido = entrada([{ ...linea, cantidad: 6, cantidadFallada: 2, cantidadEsperada: 10 }]);
  assert.doesNotThrow(() => validarEntrada(pedido));
  for (const cantidadFallada of [-1, 1.5, "2"]) {
    assert.throws(() => validarEntrada(entrada([{ ...linea, cantidadFallada }])));
  }
  assert.throws(() => validarEntrada({ proveedorId: 1, fechaCompra: "2026-12-01",
    fechaEsperada: "2026-12-08", lineas: [{ ...linea, cantidadFallada: 2 }] }));
});

test("el excedente conserva llegadas sin aceptar más unidades que las encargadas", () => {
  assert.doesNotThrow(() => validarEntrada(entrada([{ ...linea,
    cantidadEsperada: 3, cantidadLlegada: 5, cantidadFallada: 1, cantidad: 3 }] )));
  for (const cambios of [
    { cantidadLlegada: -1 }, { cantidadLlegada: 1.5 },
    { cantidadLlegada: 2, cantidadFallada: 3 },
    { cantidadLlegada: 5, cantidad: 4 },
  ]) {
    assert.throws(() => validarEntrada(entrada([{ ...linea, ...cambios }])));
  }
});
