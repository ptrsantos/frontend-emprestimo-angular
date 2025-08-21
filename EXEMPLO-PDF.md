# Exemplo de PDF Gerado

## Funcionalidade Implementada

✅ **Serviço de PDF**: `PdfService` criado com jsPDF
✅ **Botão de Download**: Adicionado na tela de simulação
✅ **Formatação**: PDF com layout profissional da CAIXA
✅ **Dados Completos**: Inclui todos os dados da simulação

## Como Usar

1. Acesse a tela de simulação
2. Preencha os dados e execute a simulação
3. Clique no botão "Gerar PDF" 
4. O arquivo será baixado automaticamente

## Exemplo de Conteúdo do PDF

```
CAIXA ECONÔMICA FEDERAL
Simulação de Empréstimo
_________________________________

Dados da Simulação:
Produto: Empréstimo Pessoal
Valor solicitado: R$ 10.000,00
Prazo: 12 meses
Taxa efetiva mensal: 1,3900%
Parcela mensal: R$ 931,50
Valor total com juros: R$ 11.178,00

Memória de Cálculo:
Mês 1: Juros R$ 139,78 | Amortização R$ 791,72 | Saldo: R$ 9.208,28
Mês 2: Juros R$ 128,74 | Amortização R$ 802,76 | Saldo: R$ 8.405,52
...
```

## Bibliotecas Utilizadas

- **jsPDF**: Para geração do arquivo PDF
- **Angular**: Framework base
- **TypeScript**: Linguagem de programação