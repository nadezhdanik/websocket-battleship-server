import { RoomUser } from "./roomUser.ts";

export interface Room {
  roomId: string;
  users: RoomUser[];
}
