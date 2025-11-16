import { AttackRequest } from "../models/attackRequest.ts";

export const parseAttackRequest = (data: unknown): AttackRequest => {
  if (typeof data !== "object" || data === null) {
    throw new Error("Invalid payload");
  }

  if (!("gameId" in data)) throw new Error("Missing gameId");
  const gameId = Reflect.get(data, "gameId");
  if (typeof gameId !== "string") throw new Error("Invalid gameId");

  if (!("indexPlayer" in data)) throw new Error("Missing indexPlayer");
  const indexPlayer = Reflect.get(data, "indexPlayer");
  if (typeof indexPlayer !== "string") throw new Error("Invalid indexPlayer");

  if (!("x" in data)) throw new Error("Missing x");
  const x = Reflect.get(data, "x");
  if (typeof x !== "number") throw new Error("Invalid x");

  if (!("y" in data)) throw new Error("Missing y");
  const y = Reflect.get(data, "y");
  if (typeof y !== "number") throw new Error("Invalid y");

  return { gameId, indexPlayer, x, y };
};
