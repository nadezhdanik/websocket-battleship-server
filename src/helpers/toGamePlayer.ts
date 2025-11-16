import { GamePlayer } from "../models/gamePlayer.ts";
import { RoomUser } from "../models/roomUser.ts";
import { userStore } from "../store/userStore.ts";

export const toGamePlayer = (roomUser: RoomUser): GamePlayer => {
  const userId = roomUser.connection.userId;

  if (!userId) {
    throw new Error("Connection does not have a userId");
  }

  const user = userStore.getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  return {
    id: roomUser.index,
    name: user.name,
    connection: roomUser.connection,
    ships: [],
    board: [],
  };
};
