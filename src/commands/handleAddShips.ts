import { AddShipsRequest } from "../models/addShipsReques.ts";
import { StartGameResponse } from "../models/startGameResponse.ts";
import { gameStore } from "../store/gameStore.ts";

export const handleAddShips = (payload: AddShipsRequest): void => {
  const { gameId, indexPlayer, ships } = payload;

  const game = gameStore.getGame(gameId);
  if (!game) throw new Error("Game not found");

  const currentPlayer = game.players[game.currentPlayerIndex];
  if (!currentPlayer) throw new Error("Current player not found");

  game.players.forEach((p) => {
    const response: StartGameResponse = {
      ships: p.ships,
      currentPlayerIndex: currentPlayer.id,
    };

    p.connection.send({
      type: "start_game",
      id: 0,
      data: JSON.stringify(response),
    });
  });
};
