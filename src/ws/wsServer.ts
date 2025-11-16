import { RawData, WebSocket, WebSocketServer } from "ws";
import { Connection } from "./connection.ts";
import { Message } from "./models/message.ts";

export class BattleshipServer {
  private wss: WebSocketServer;
  private connections: Map<number, Connection> = new Map();

  constructor(port: number) {
    this.wss = new WebSocketServer({ port });
    this.init();
  }

  private init(): void {
    this.wss.on("connection", (ws: WebSocket): void => {
      const connection = new Connection(ws);
      this.connections.set(connection.id, connection);
      console.log(`New connection established: ${connection.id}`);

      ws.on("message", (raw: RawData): void =>
        this.handleMessage(connection, raw)
      );
      ws.on("close", (): void => this.handleClose(connection));
    });
  }

  private handleMessage(connection: Connection, raw: RawData): void {
    console.log(`Received from connection ${connection.id}: ${raw}`);

    let message: Message;
    try {
      message = JSON.parse(raw.toString());
    } catch (err) {
      connection.send({
        type: "error",
        data: { message: "Invalid JSON" },
        id: 0,
      });
      return;
    }

    const response: Message = {
      type: "echo",
      data: message.data,
      id: message.id,
    };
    connection.send(response);
  }

  private handleClose(connection: Connection): void {
    connection.close();
    this.connections.delete(connection.id);
  }

  public broadcast(message: Message): void {
    for (const connection of this.connections.values()) {
      connection.send(message);
    }
  }

  public close(): void {
    this.wss.clients.forEach((client) => client.close());
    this.wss.close();
    console.log("WebSocket server closed");
  }
}
