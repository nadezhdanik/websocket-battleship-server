import { roomStore } from "../store/roomStore.ts";
import { Message } from "../models/message.ts";

export const broadcastRoomUpdate = (): void => {
  const rooms = roomStore.getRoomList().map((room) => ({
    roomId: room.roomId,
    roomUsers: room.users.map((u) => ({
      name: u.name,
      index: u.index,
    })),
  }));

  const message: Message = {
    type: "update_room",
    id: 0,
    data: JSON.stringify(rooms),
  };

  roomStore.getRoomList().forEach((room) => {
    room.users.forEach((user) => user.connection.send(message));
  });

  console.log("Broadcast room update");
};
