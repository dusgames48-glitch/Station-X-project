# Solução de Problemas - StationX

## Erro: ERR_CONNECTION_REFUSED no localhost:5173

Se você está vendo o erro "Não é possível acessar esse site" ou "ERR_CONNECTION_REFUSED", siga estes passos:

### 1. Verificar se o servidor está rodando

No terminal, certifique-se de que você está na pasta do projeto e execute:

```bash
npm run dev
```

Você deve ver uma mensagem como:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### 2. Se o servidor não iniciar

**Opção A: Matar processos na porta 5173**
```bash
# Encontrar o processo usando a porta
netstat -ano | findstr :5173

# Matar o processo (substitua PID pelo número do processo)
taskkill /PID <PID> /F
```

**Opção B: Usar outra porta**
Edite o arquivo `vite.config.js` e mude a porta:
```javascript
server: {
  port: 3000,  // ou outra porta disponível
}
```

### 3. Problemas com Firewall do Windows

O Windows Firewall pode estar bloqueando a conexão:

1. Abra **Configurações do Windows**
2. Vá em **Privacidade e Segurança** > **Firewall do Windows**
3. Clique em **Permitir um aplicativo pelo Firewall**
4. Procure por **Node.js** e marque as caixas para **Privado** e **Público**
5. Se não encontrar, clique em **Permitir outro aplicativo** e adicione o Node.js

### 4. Problemas com Antivírus

Alguns antivírus bloqueiam servidores locais:

- Adicione a pasta do projeto às exceções do antivírus
- Desative temporariamente o antivírus para testar

### 5. Verificar se o Node.js está instalado corretamente

```bash
node --version
npm --version
```

Se não funcionar, reinstale o Node.js de: https://nodejs.org/

### 6. Limpar cache e reinstalar dependências

```bash
# Limpar cache do npm
npm cache clean --force

# Deletar node_modules e package-lock.json
rmdir /s /q node_modules
del package-lock.json

# Reinstalar
npm install

# Tentar novamente
npm run dev
```

### 7. Usar IP local em vez de localhost

Tente acessar usando o IP local:
- No terminal, execute: `ipconfig`
- Procure por "IPv4" (geralmente algo como 192.168.x.x)
- Acesse: `http://192.168.x.x:5173`

Ou edite o `vite.config.js`:
```javascript
server: {
  host: '0.0.0.0',  // Permite acesso de qualquer IP
  port: 5173
}
```

### 8. Verificar se há múltiplas instâncias do Vite rodando

Feche todos os terminais e processos do Node.js:
```bash
taskkill /F /IM node.exe
```

Depois inicie novamente:
```bash
npm run dev
```

## Dicas Adicionais

- Sempre verifique se o terminal mostra "ready" antes de abrir o navegador
- Use `Ctrl + C` no terminal para parar o servidor quando necessário
- Se nada funcionar, tente reiniciar o computador

