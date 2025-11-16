export interface AttackResult {
  position: { x: number; y: number };
  currentPlayer: string;
  status: "miss" | "shot" | "killed";
}
