export class User {
  constructor(name) {
    this.name = name;
    this.createdAt = new Date().toISOString();
  }
}
