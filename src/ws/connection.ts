import { WebSocket } from "ws";
import { Message } from "../models/message.ts";

export class Connection {
  private static nexId = 1;
  private socket: WebSocket;
  public readonly id: number;
  public userId?: string;

  constructor(socket: WebSocket) {
    this.socket = socket;
    this.id = Connection.nexId++;
  }

  public send(message: Message): void {
    const json = JSON.stringify(message);
    this.socket.send(json);
    console.log(`Sent to connection ${this.id}: ${json}`);
  }

  public close(): void {
    console.log(`Connection ${this.id} closed`);
  }

  public getSocket(): WebSocket {
    return this.socket;
  }
}
