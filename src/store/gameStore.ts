import { Game } from "../models/game.ts";
import { GamePlayer } from "../models/gamePlayer.ts";

export class GameStore {
  private games = new Map<string, Game>();
  private nextGameId = 1;

  public createGame(player1: GamePlayer, player2: GamePlayer): Game {
    const id = String(this.nextGameId++);
    const game: Game = {
      id,
      players: [player1, player2],
      currentPlayerIndex: 0,
    };
    this.games.set(id, game);
    return game;
  }

  public getGame(gameId: string): Game | undefined {
    return this.games.get(gameId);
  }

  public updateCurrentPlayer(gameId: string, nextIndex: number): void {
    const game = this.games.get(gameId);
    if (game) {
      game.currentPlayerIndex = nextIndex;
    }
  }
}

export const gameStore = new GameStore();
