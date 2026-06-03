import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/core/user.service';
import { User } from 'src/app/model/user';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
})
export class UserComponent {
  userData: User[] = [];
  searchText: string = '';
  isLoading: boolean = false;
  columns = [
    { name: 'ID', field: 'id' },
    { name: 'Name', field: 'name' },
    { name: 'Username', field: 'username' },
    { name: 'Email', field: 'email' },
    { name: 'Phone', field: 'phone' },
    { name: 'Website', field: 'website' },
  ];
  actions = [
    {
      name: 'View',
      icon: 'visibility',
      color: 'accent',
      onClick: (user: User) => this.viewUser(user),
    },
    {
      name: 'Edit',
      icon: 'edit',
      color: 'primary',
      onClick: (user: User) => this.editUser(user),
    },
    {
      name: 'Delete',
      icon: 'delete',
      color: 'warn',
      onClick: (user: User) => this.deleteUser(user),
    },
  ];
  constructor(
    private userService: UserService,
    private router: Router,
  ) {}
  ngOnInit() {
    this.fetchUsers();
  }

  fetchUsers() {
    this.isLoading = true;
    this.userService.getUser().subscribe((data: User[]) => {
      this.userData = data;
      this.isLoading = false;
    });
  }
  addUser() {
    this.router.navigate(['/add-user']);
  }
  editUser(user: User) {
    this.router.navigate(['/add-user'], {
      queryParams: { mode: 'edit', id: user.id },
    });
  }
  viewUser(user: User) {
    this.router.navigate(['/add-user'], {
      queryParams: { mode: 'view', id: user.id },
    });
  }
  deleteUser(user: User) {
    this.userService.deleteUser(user.id);
    this.userData = this.userData.filter((u) => u.id !== user.id);
    this.isLoading = false;
  }
}
