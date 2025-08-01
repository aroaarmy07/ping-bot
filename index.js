// --- Servidor Express para que Replit no apague el ping-bot ---
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Ping-bot activo");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Ping-bot escuchando en puerto ${PORT}`);
});

// --- Ping al bot principal ---
const BOT_URL =
  "https://1819f065-4851-477f-9ea6-bba3d72a5bf5-00-315pr6eyahb1j.kirk.replit.dev/";

function ping() {
  fetch(BOT_URL)
    .then((res) => console.log("Ping enviado con status:", res.status))
    .catch((err) => console.error("Error en ping:", err));
}

setInterval(ping, 240000); // cada 4 minutos
ping(); // primer ping inmediato
