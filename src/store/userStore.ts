import { User } from "../models/user.ts";
import { Connection } from "../ws/connection.ts";

class UserStore {
  private users = new Map<string, User>();
  private nextId = 1;
  private connections: Set<Connection> = new Set();

  public registerOrLogin(name: string, password: string): User {
    const existingUser = [...this.users.values()].find(
      (user) => user.name === name
    );

    if (existingUser) {
      if (existingUser.password === password) {
        return existingUser;
      } else {
        throw new Error("Incorrect password");
      }
    }

    const id = String(this.nextId++);
    const newUser: User = { id, name, password, wins: 0 };
    this.users.set(id, newUser);
    console.log(`Registered new user: ${name} with id: ${id}`);
    return newUser;
  }

  public addConnection(connection: Connection): void {
    this.connections.add(connection);
    console.log(
      `Added connection ${connection.id} for user ${connection.userId}`
    );
  }

  public incrementWins(userId: string): void {
    const user = this.users.get(userId);
    if (!user) return;
    user.wins += 1;
    console.log(`User ${user.name} now has ${user.wins} wins`);
    this.broadcastWinners();
  }

  public broadcastWinners(): void {
    const winners = [...this.users.values()].map((user) => ({
      name: user.name,
      wins: user.wins,
    }));

    const message = {
      type: "update_winners",
      id: 0,
      data: JSON.stringify(winners),
    };

    this.connections.forEach((connection) => {
      if (connection.userId) connection.send(message);
    });

    console.log("Broadcasted winners update to all connections");
  }

  public getUserById(userId: string): User | undefined {
    return this.users.get(userId);
  }
}

export const userStore = new UserStore();
