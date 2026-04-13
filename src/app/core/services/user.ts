import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({ providedIn: 'root' })
export class UserService {

  constructor(private api: ApiService) {}

  getUsers() {
    return this.api.get('/users');
  }

  addUser(name: string, email: string) {
    return this.api.post(`/users?name=${name}&email=${email}`, {});
  }
}
