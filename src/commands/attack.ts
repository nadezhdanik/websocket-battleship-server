import { Connection } from "../ws/connection.ts";
import { gameStore } from "../store/gameStore.ts";
import { userStore } from "../store/userStore.ts";
import { Message } from "../models/message.ts";
import { parseAttackRequest } from "../helpers/parseAttackRequest.ts";
import { getShipCells } from "../helpers/getShipCells.ts";

export const attack = (connection: Connection, data: unknown): void => {
  const { gameId, indexPlayer, x, y } = parseAttackRequest(data);

  const game = gameStore.getGame(gameId);
  if (!game) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "Game not found" }),
    });
    return;
  }

  const attacker = game.players[game.currentPlayerIndex];
  if (!attacker || attacker.id !== indexPlayer) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "Not your turn" }),
    });
    return;
  }

  const opponent = game.players.find((p) => p.id !== indexPlayer);
  if (!opponent) {
    connection.send({
      type: "error",
      id: 0,
      data: JSON.stringify({ message: "Opponent not found" }),
    });
    return;
  }

  let status: "miss" | "shot" | "killed" = "miss";

  const hitShip = opponent.ships.find((ship) =>
    getShipCells(ship).some((cell) => cell.x === x && cell.y === y)
  );

  if (hitShip) {
    hitShip.hits = (hitShip.hits ?? 0) + 1;

    status = hitShip.hits === hitShip.length ? "killed" : "shot";
  }

  const nextPlayerIndex =
    status === "miss"
      ? game.players.findIndex((p) => p.id !== indexPlayer)
      : game.currentPlayerIndex;

  gameStore.updateCurrentPlayer(gameId, nextPlayerIndex);

  const result = {
    position: { x, y },
    currentPlayer: game.players[nextPlayerIndex]?.id,
    status,
  };

  const attackMessage: Message = {
    type: "attack",
    id: 0,
    data: JSON.stringify(result),
  };

  game.players.forEach((player) => player.connection.send(attackMessage));

  const allSunk = opponent.ships.every((ship) => ship.hits === ship.length);

  if (allSunk) {
    const finishMessage: Message = {
      type: "finish",
      id: 0,
      data: JSON.stringify({ winPlayer: attacker.id }),
    };
    game.players.forEach((player) => player.connection.send(finishMessage));
    userStore.incrementWins(attacker.id);
  }
};
