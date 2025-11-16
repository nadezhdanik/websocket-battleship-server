import { GamePlayer } from "./gamePlayer.ts";

export interface Game {
  id: string;
  players: GamePlayer[];
  currentPlayerIndex: number;
}
