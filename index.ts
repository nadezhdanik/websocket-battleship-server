import { WebSocketServer } from "ws";
import { httpServer } from "./src/http_server/index.ts";
import * as dotenv from "dotenv";
import { Connection } from "./src/ws/connection.ts";
import { handleMessage } from "./src/commands/handleMessage.ts";

dotenv.config();

const HTTP_PORT = 8181;
const WS_PORT = process.env.WS_PORT ? parseInt(process.env.WS_PORT, 10) : 3000;

httpServer.listen(HTTP_PORT);
console.log(`Start static http server on the ${HTTP_PORT} port!`);

const wsServer = new WebSocketServer({ port: WS_PORT });
console.log(`WebSocket server started on ws://localhost:${WS_PORT}`);

wsServer.on("connection", (socket) => {
  const connection = new Connection(socket);

  socket.on("message", (raw) => {
    handleMessage(connection, raw.toString());
  });

  socket.on("close", () => {
    connection.close();
  });
});
