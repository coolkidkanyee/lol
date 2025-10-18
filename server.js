import express from "express";
import { createProxyServer } from "http-proxy";

const app = express();
const proxy = createProxyServer({
  target: "ws://<your-server-ip>:<port>", // your Eaglercraft backend
  ws: true,
  changeOrigin: true
});

app.use((req, res) => proxy.web(req, res));

const server = app.listen(8080, () => console.log("Proxy running on 8080"));
server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});
