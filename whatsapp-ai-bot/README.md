# Bot de WhatsApp com IA (Claude)

Bot que conecta ao WhatsApp e responde mensagens usando a IA Claude (Anthropic).

> **Aviso:** este bot usa uma biblioteca não-oficial (Baileys) para se conectar ao WhatsApp. Isso viola os Termos de Serviço do WhatsApp e pode resultar no banimento do número usado. Use por sua conta e risco, preferencialmente com um número de teste.

## Como usar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Crie sua chave de API em https://console.anthropic.com (seção "API Keys").

3. Copie o arquivo de exemplo e cole sua chave:
   ```bash
   cp .env.example .env
   ```
   Edite o `.env` e substitua `sk-ant-coloque-sua-chave-aqui` pela sua chave real.

4. Inicie o bot:
   ```bash
   npm start
   ```

5. Escaneie o QR code exibido no terminal usando o WhatsApp do celular (Configurações > Dispositivos conectados > Conectar dispositivo).

6. Pronto! Qualquer mensagem enviada para o número conectado será respondida pela IA.
