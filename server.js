const WebSocket = require("ws");

const PORT = process.env.PORT || 3000;

const wss = new WebSocket.Server({ port: PORT });

wss.on("connection", (ws) => {
  console.log("🟢 Client ulandi");

  ws.on("message", (message) => {
    console.log("📩 Keldi:", message.toString());

    // hamma clientlarga yuborish
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("🔴 Client uzildi");
  });
});

console.log("🚀 WebSocket server ishlayapti:", PORT);
