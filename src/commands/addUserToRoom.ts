import { Connection } from "../ws/connection.ts";
import { roomStore, RoomStore } from "../store/roomStore.ts";
import { gameStore, GameStore } from "../store/gameStore.ts";
import { Message } from "../models/message.ts";
import { GamePlayer } from "../models/gamePlayer.ts";
import { RoomUser } from "../models/roomUser.ts";
import { userStore } from "../store/userStore.ts";
import { toGamePlayer } from "../helpers/toGamePlayer.ts";

export const addUserToRoom = (connection: Connection, roomId: string): void => {
  const userId = connection.userId;
  if (!userId) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "Connection has no userId" }),
    });
    return;
  }

  const user = userStore.getUserById(userId);
  if (!user) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "User not found" }),
    });
    return;
  }

  const room = roomStore.getRoomById(roomId);
  if (!room) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "Room not found" }),
    });
    return;
  }

  const roomUser: RoomUser = {
    index: connection.id.toString(),
    name: user.name,
    connection,
  };
  roomStore.addUserToRoom(roomId, roomUser);

  console.log(`User ${user.name} added to room ${roomId}`);

  roomStore.broadcastRoomUpdate();

  if (room.users.length < 2) {
    return;
  }

  const [user1, user2] = room.users;

  if (!user1 || !user2) return;

  const player1 = toGamePlayer(user1);
  const player2 = toGamePlayer(user2);

  const game = gameStore.createGame(player1, player2);

  [player1, player2].forEach((player) => {
    const msg: Message = {
      type: "create_game",
      id: 0,
      data: JSON.stringify({
        idGame: game.id,
        idPlayer: player.id,
      }),
    };
    player.connection.send(msg);
  });

  console.log(`Game ${game.id} started for room ${roomId}`);
};
