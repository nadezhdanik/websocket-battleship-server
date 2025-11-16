import { Ship } from "./ship.ts";

export interface StartGameResponse {
  ships: Ship[];
  currentPlayerIndex: string;
}
