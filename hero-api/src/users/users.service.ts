import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users: Array<{ id: string; email: string }> = [];

  findAll() {
    return this.users;
  }

  findOne(id: string) {
    return this.users.find((u) => u.id === id) ?? null;
  }

  create(input: { email: string; password: string }) {
    const id = (this.users.length + 1).toString();
    const user = { id, email: String(input?.email ?? `user${id}@example.com`) };
    this.users.push(user);
    return user;
  }
}
