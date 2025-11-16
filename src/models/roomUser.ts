import { Connection } from "../ws/connection.ts";

export interface RoomUser {
  name: string;
  index: string;
  connection: Connection;
}
