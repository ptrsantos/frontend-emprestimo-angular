# Guia de Debug - Cadastro de Produtos

## Problemas Identificados e Soluções

### 1. Falta de Logs Detalhados
**Problema**: O sistema não informava erros específicos quando o cadastro falhava.

**Solução Implementada**:
- ✅ Logs detalhados no componente `cadastro-produto.component.ts`
- ✅ Logs no serviço `api.service.ts` para rastrear requisições
- ✅ Componente de debug em tempo real (`debug-panel.component.ts`)

### 2. Validações Insuficientes
**Problema**: Validações básicas que não capturavam todos os casos de erro.

**Solução Implementada**:
- ✅ Validações mais robustas (min/max length, valores numéricos)
- ✅ Logs de mudanças no formulário
- ✅ Marcação automática de campos tocados em caso de erro

### 3. Tratamento de Erro Limitado
**Problema**: Mensagens de erro genéricas sem detalhes específicos.

**Solução Implementada**:
- ✅ Mensagens específicas por tipo de erro HTTP
- ✅ Logs detalhados no console do navegador
- ✅ Notificações mais informativas

## Como Usar o Debug

### 1. Panel de Debug
- Clique no botão 🐛 no canto inferior direito
- Monitore o status da API em tempo real
- Teste a conexão manualmente
- Visualize logs do console

### 2. Console do Navegador
Abra o DevTools (F12) e observe os logs:

```
=== INÍCIO DO CADASTRO ===
Form válido: true
Form value: {nome: "Teste", taxaJurosAnual: "5", prazoMaximo: "12"}
Produto a ser enviado: {nome: "Teste", taxa: 0.05, prazo: 12}
🚀 Cadastrando produto: {nome: "Teste", taxa: 0.05, prazo: 12}
URL: http://localhost:3000/produtos
✅ Resposta da API: {id: 1, nome: "Teste", taxa: 0.05, prazo: 12}
✅ Sucesso na requisição: {id: 1, nome: "Teste", taxa: 0.05, prazo: 12}
```

### 3. Teste do Backend
Execute o script de teste:
```bash
node test-backend.js
```

## Checklist de Troubleshooting

### Frontend
- [ ] Formulário está válido?
- [ ] Dados estão sendo convertidos corretamente?
- [ ] Requisição está sendo enviada?
- [ ] Headers estão corretos?

### Backend
- [ ] Servidor está rodando na porta 3000?
- [ ] Endpoint `/produtos` existe?
- [ ] CORS está configurado?
- [ ] Banco de dados está conectado?

### Rede
- [ ] Não há bloqueio de firewall?
- [ ] Proxy/VPN não está interferindo?
- [ ] Conexão com internet está estável?

## Logs Importantes

### Sucesso no Cadastro
```
✅ Sucesso na requisição: {produto cadastrado}
✅ Produto "Nome" cadastrado com sucesso!
```

### Erro de Conexão
```
❌ Erro na API: HttpErrorResponse
Status: 0
❌ Erro na conexão: Http failure response for http://localhost:3000/produtos: 0 Unknown Error
```

### Erro de Validação
```
❌ Formulário inválido
Form errors: {nome: {required: true}}
```

## Próximos Passos

1. **Execute o teste do backend**: `node test-backend.js`
2. **Abra o DevTools** e monitore o console
3. **Use o Debug Panel** para monitorar a API
4. **Tente cadastrar um produto** e observe os logs
5. **Verifique se o backend está rodando** na porta 3000

## Comandos Úteis

```bash
# Testar backend
node test-backend.js

# Verificar se a porta 3000 está em uso (Windows)
netstat -ano | findstr :3000

# Iniciar o frontend
ng serve

# Verificar logs do Angular
ng serve --verbose
```