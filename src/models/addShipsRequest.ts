import { Ship } from "./ship.ts";

export interface AddShipsRequest {
  gameId: string;
  ships: Ship[];
  indexPlayer: string;
}
