import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html'
})
export class UsersComponent implements OnInit {

  users: any[] = [];
  name = '';
  email = '';
  search = '';

  constructor(private service: UserService, private cd: ChangeDetectorRef) { }

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getUsers().subscribe((res: any) => {
      this.users = res;
      this.cd.detectChanges();
    });
  }

  get filteredUsers() {
    if (!this.search) {
      return this.users;
    }

    return this.users.filter(u =>
      u.name.toLowerCase().includes(this.search.toLowerCase())
    );
  }
  addUser() {
    this.service.addUser(this.name, this.email).subscribe(() => this.load());
  }
}