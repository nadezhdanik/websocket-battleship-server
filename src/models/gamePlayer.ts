import { Connection } from "../ws/connection.ts";
import { Ship } from "./ship.ts";

export interface GamePlayer {
  id: string;
  name: string;
  connection: Connection;
  ships: Ship[];
  board: ("empty" | "hit" | "miss")[][];
}
