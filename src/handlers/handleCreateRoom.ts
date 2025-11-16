import { RoomUser } from "../models/roomUser.ts";
import { roomStore } from "../store/roomStore.ts";
import { userStore } from "../store/userStore.ts";
import { Connection } from "../ws/connection.ts";
import { broadcastRoomUpdate } from "./broadcastRoomUpdate.ts";

export const handleCreateRoom = (connection: Connection): void => {
  if (!connection.userId) return;

  const user = userStore.getUserById(connection.userId);
  if (!user) return;

  const roomUser: RoomUser = {
    name: user.name,
    index: user.id,
    connection,
  };

  const room = roomStore.createRoom(roomUser);
  console.log(`Room ${room.roomId} created by ${user.name}`);

  broadcastRoomUpdate();
};
