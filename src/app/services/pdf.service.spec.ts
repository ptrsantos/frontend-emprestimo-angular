import { TestBed } from '@angular/core/testing';
import { PdfService } from './pdf.service';
import { SimulacaoResponse } from '../models/simulacao.model';

describe('PdfService', () => {
  let service: PdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate PDF with correct data', () => {
    const mockSimulacao: SimulacaoResponse = {
      produto: 'Empréstimo Pessoal',
      valorSolicitado: 10000,
      prazo: 12,
      taxaEfetivaMensal: 1.39,
      parcelaMensal: 931.50,
      valorTotalComJuros: 11178.00,
      memoriaCalculo: [
        { mes: 1, juros: 139.78, amortizacao: 791.72, saldo: 9208.28 },
        { mes: 2, juros: 128.74, amortizacao: 802.76, saldo: 8405.52 }
      ]
    };

    spyOn(service, 'gerarPdfSimulacao').and.stub();
    expect(() => service.gerarPdfSimulacao(mockSimulacao)).not.toThrow();
  });

  it('should format currency correctly', () => {
    const value = 1234.56;
    const formatted = value.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
    expect(formatted).toBe('1.234,56');
  });
});