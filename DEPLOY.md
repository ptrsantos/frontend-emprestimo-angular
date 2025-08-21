# Deploy no Vercel - Simulação de Empréstimos Caixa

## Pré-requisitos
- Conta no GitHub
- Conta no Vercel (pode usar login do GitHub)
- Código versionado no GitHub

## Passos para Deploy

### 1. Preparar o repositório
```bash
git add .
git commit -m "Configuração para deploy no Vercel"
git push origin main
```

### 2. Deploy no Vercel

#### Opção A: Via Dashboard Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione seu repositório
5. Configure:
   - Framework Preset: **Angular**
   - Build Command: `npm run vercel-build`
   - Output Directory: `dist/simulacao-emprestimos`
6. Clique em "Deploy"

#### Opção B: Via CLI Vercel
```bash
npm i -g vercel
vercel login
vercel --prod
```

### 3. Configurações Automáticas
O arquivo `vercel.json` já está configurado com:
- Build command personalizado
- Roteamento SPA para Angular
- Diretório de saída correto

### 4. URL da Aplicação
Após o deploy, você receberá uma URL como:
`https://seu-projeto.vercel.app`

## Comandos Úteis

### Build local para testar
```bash
npm run vercel-build
```

### Servir build localmente
```bash
npx http-server dist/simulacao-emprestimos
```

## Troubleshooting

### Erro de build
- Verifique se todas as dependências estão no package.json
- Execute `npm install` antes do deploy

### Erro 404 em rotas
- O arquivo vercel.json já configura o fallback para index.html
- Certifique-se que está usando Angular Router corretamente

### Build muito grande
- Otimize imagens em src/assets/
- Remova dependências não utilizadas
- Use lazy loading para componentes