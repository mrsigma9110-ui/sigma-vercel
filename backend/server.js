const express = require('express');
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const path = require('path');
const app = express();
app.use(express.json());

const sessions = new Map();

async function createSession(number) {
  const { state, saveCreds } = await useMultiFileAuthState(`./sessions/${number}`);
  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on('creds.update', saveCreds);

  return new Promise((resolve, reject) => {
    sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect, qr } = update;
      if (qr) {
        // For pairing code method
      }
      if (connection === 'open') {
        resolve(sock);
      }
      if (connection === 'close') {
        const reason = lastDisconnect?.error?.output?.statusCode;
        if (reason !== DisconnectReason.loggedOut) {
          // retry logic if needed
        }
      }
    });

    // Request pairing code
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(number);
        resolve(code);
      } catch (e) {
        reject(e);
      }
    }, 2000);
  });
}

app.post('/x', async (req, res) => {
  try {
    const { a, b } = req.body;
    if (a === 'gen') {
      const number = b.number.replace(/[^\d]/g, '');
      const code = await createSession(number);
      return res.json({ c: code });
    }
    if (a === 'status') {
      return res.json({ active: 12, limit: 50 });
    }
    res.json({ e: 'Unknown action' });
  } catch (err) {
    res.json({ e: err.message || 'Failed to generate code' });
  }
});

app.use(express.static(path.join(__dirname, '..')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SIGMA-MD Pair server running on port ${PORT}`));
