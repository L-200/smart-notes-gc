import { describe, test, expect } from "vitest"
import { calcularDesconto } from "./calcularDesconto.js"

describe("Testes da calculadora de descontos", () => {
  test("Descontos de preços com 10", () => {
    expect(calcularDesconto(10, 5)).toBe(9.5)
    expect(calcularDesconto(10, 25)).toBe(7.5)
  })
  test("Descontos de preços com preços quebrados", () => {
    expect(calcularDesconto(10.47, 13)).toBe(9.11)
    expect(calcularDesconto(25.99, 15)).toBe(22.09)
  })
})
