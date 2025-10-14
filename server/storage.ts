import { type Game, defaultGames } from "@shared/schema";

export interface IStorage {
  getGames(): Promise<Game[]>;
}

export class MemStorage implements IStorage {
  private games: Game[];

  constructor() {
    this.games = [...defaultGames];
  }

  async getGames(): Promise<Game[]> {
    return this.games;
  }
}

export const storage = new MemStorage();
