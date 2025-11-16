import { Ship } from "./ship.ts";

export interface AddShipsRequest {
  gameId: string;
  indexPlayer: string;
  ships: Ship[];
}
