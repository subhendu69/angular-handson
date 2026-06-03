import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../model/user';
import { map, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private readonly storageKey = 'users';

  getUser(): Observable<User[]> {
    const storedUsers = this.getStoredUsers();

    if (storedUsers.length > 0) {
      return of(storedUsers);
    }

    return this.http
      .get<User[]>('https://jsonplaceholder.typicode.com/users')
      .pipe(tap((users) => this.saveUsers(users)));
  }

  getUserById(id: number): Observable<User | undefined> {
    return this.getUser().pipe(map((users) => users.find((user) => user.id === id)));
  }

  addUser(user: User): Observable<User> {
    const users = this.getStoredUsers();
    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = { ...user, id: nextId };

    this.saveUsers([...users, newUser]);
    return of(newUser);
  }

  deleteUser(id: number) {
    const users = this.getStoredUsers();
    this.saveUsers(users.filter((user) => user.id !== id));
    return of(true);
  }
  editUser(user: User) {
    const users = this.getStoredUsers();
    const updatedUsers = users.map((currentUser) =>
      currentUser.id === user.id ? user : currentUser,
    );

    this.saveUsers(updatedUsers);
    return of(user);
  }

  private getStoredUsers(): User[] {
    const users = localStorage.getItem(this.storageKey);

    return users ? (JSON.parse(users) as User[]) : [];
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }
}
