import 'dotenv/config';
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function perguntarIA(mensagem) {
  const resposta = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [{ role: 'user', content: mensagem }],
  });
  return resposta.content[0].text;
}

async function iniciarBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
  const sock = makeWASocket({ auth: state });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('Escaneie o QR code abaixo com o WhatsApp:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'close') {
      const motivo = lastDisconnect?.error?.output?.statusCode;
      if (motivo !== DisconnectReason.loggedOut) {
        console.log('Conexão perdida, reconectando...');
        iniciarBot();
      } else {
        console.log('Sessão encerrada. Apague a pasta auth_info_baileys e escaneie o QR novamente.');
      }
    } else if (connection === 'open') {
      console.log('Bot conectado ao WhatsApp!');
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const remetente = msg.key.remoteJid;
    const texto = msg.message.conversation || msg.message.extendedTextMessage?.text;
    if (!texto) return;

    console.log(`Mensagem de ${remetente}: ${texto}`);

    try {
      const resposta = await perguntarIA(texto);
      await sock.sendMessage(remetente, { text: resposta });
    } catch (erro) {
      console.error('Erro ao consultar a IA:', erro);
      await sock.sendMessage(remetente, { text: 'Desculpe, ocorreu um erro ao processar sua mensagem.' });
    }
  });
}

iniciarBot();
