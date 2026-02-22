/* Set up a way to make a dummy Database.*/

interface Database {
  get(id: string): string;
  set(id: string, value: string): void;
}

class UserDatabase implements Database {
  private db: Record<string, string> = {};
  get(id: string): string {
    return this.db[id];
  }
  set(id: string, value: string): void {
    this.db[id] = value;
  }
}

export default UserDatabase;
