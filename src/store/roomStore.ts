import { Message } from "../models/message.ts";
import { Room } from "../models/room.ts";
import { RoomUser } from "../models/roomUser.ts";

export class RoomStore {
  private rooms = new Map<string, Room>();
  private nextRoomId = 1;

  public createRoom(user: RoomUser): Room {
    const id = String(this.nextRoomId++);
    const room: Room = {
      roomId: id,
      users: [user],
    };
    this.rooms.set(id, room);
    return room;
  }

  public addUserToRoom(roomId: string, user: RoomUser): Room | undefined {
    const room = this.rooms.get(roomId);
    if (!room) return undefined;

    room.users.push(user);
    return room;
  }

  public getRoomList(): Room[] {
    return [...this.rooms.values()];
  }

  public getRoomById(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }

  public broadcastRoomUpdate(): void {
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
  }
}

export const roomStore = new RoomStore();
