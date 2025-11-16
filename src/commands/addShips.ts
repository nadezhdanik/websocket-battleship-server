import { AddShipsRequest } from "../models/addShipsRequest.ts";
import { Message } from "../models/message.ts";
import { gameStore } from "../store/gameStore.ts";

export const addShips = (payload: AddShipsRequest): void => {
  const { gameId, ships, indexPlayer } = payload;

  const game = gameStore.getGame(gameId);
  if (!game) throw new Error("Game not found");

  const player = game.players.find((p) => p.id === indexPlayer);
  if (!player) throw new Error("Player not in game");

  player.ships = ships.map((ship) => ({
    ...ship,
    hits: 0,
  }));

  if (!player.board.length) {
    player.board = Array.from({ length: 10 }, () => Array(10).fill(null));
  }

  const allPlaced = game.players.every((p) => p.ships.length > 0);

  if (allPlaced) {
    game.players.forEach((p) => {
      const msg: Message = {
        type: "start_game",
        id: 0,
        data: JSON.stringify({
          ships: p.ships,
          currentPlayerIndex: game.currentPlayerIndex,
        }),
      };
      p.connection.send(msg);
    });

    console.log(`Game ${gameId} started with both players' ships placed`);
  } else {
    console.log(`Player ${player.name} placed ships for game ${gameId}`);
  }
};
