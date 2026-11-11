export function calcularDesconto(preco: number, percentual: number): number {
  const desconto = preco * (percentual / 100)
  return Number((preco - desconto).toFixed(2))
}
