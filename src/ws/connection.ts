import { WebSocket } from "ws";
import { Message } from "./models/message.ts";

export class Connection {
  private static nexId = 1;
  public readonly id: number;
  public userId?: string;
  private socket: WebSocket;

  constructor(socket: WebSocket) {
    this.socket = socket;
    this.id = Connection.nexId++;
  }

  send(message: Message): void {
    const json = JSON.stringify(message);
    this.socket.send(json);
    console.log(`Sent to connection ${this.id}: ${json}`);
  }

  close(): void {
    console.log(`Connection ${this.id} closed`);
  }
}
