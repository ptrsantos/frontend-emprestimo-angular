export interface SimulacaoRequest {
  produtoId: number;
  valorEmprestimo: number;
  numeroMeses: number;
}

export interface SimulacaoResponse {
  produto: string;
  valorSolicitado: number;
  prazo: number;
  taxaEfetivaMensal: number;
  parcelaMensal: number;
  valorTotalComJuros: number;
  memoriaCalculo: MemoriaCalculo[];
}

export interface MemoriaCalculo {
  mes: number;
  juros: number;
  amortizacao: number;
  saldo: number;
}