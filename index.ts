import { httpServer } from "./src/http_server/index.ts";
import { BattleshipServer } from "./src/ws/wsServer.ts";
import * as dotenv from "dotenv";

dotenv.config();

const HTTP_PORT = 8181;

const WS_PORT = process.env.WS_PORT ? parseInt(process.env.WS_PORT, 10) : 3000;

httpServer.listen(HTTP_PORT);
console.log(`Start static http server on the ${HTTP_PORT} port!`);

const wsServer = new BattleshipServer(WS_PORT);
console.log(`Start WebSocket server on the ${WS_PORT} port!`);
