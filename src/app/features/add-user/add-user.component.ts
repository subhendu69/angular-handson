import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/core/user.service';
import { User } from 'src/app/model/user';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css'],
})
export class AddUserComponent {
  userForm: FormGroup = new FormGroup({});
  mode: 'add' | 'edit' | 'view' = 'add';
  userId: number | null = null;
  get pageTitle(): string {
    if (this.mode === 'edit') {
      return 'Edit Employee';
    }

    if (this.mode === 'view') {
      return 'View Employee';
    }

    return 'Add Employee';
  }

  get isViewMode(): boolean {
    return this.mode === 'view';
  }

  get isEditMode(): boolean {
    return this.mode === 'edit';
  }

  get isAddMode(): boolean {
    return this.mode === 'add';
  }
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
  ) {}
  onCancel() {
    this.router.navigate(['/user']);
  }
  onSubmit() {
    if (this.isViewMode) {
      this.router.navigate(['/user']);
      return;
    }

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const user = this.userForm.getRawValue() as User;

    if (this.isEditMode && this.userId) {
      this.userService.editUser({ ...user, id: this.userId }).subscribe(() => {
        this.router.navigate(['/user']);
      });
      return;
    }

    this.userService.addUser(user).subscribe(() => {
      this.router.navigate(['/user']);
    });
  }
  ngOnInit() {
    this.userForm = new FormGroup({
      name: new FormControl('', Validators.required),
      username: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      phone: new FormControl('', Validators.required),
      website: new FormControl('', Validators.required),
    });

    this.route.queryParams.subscribe((params) => {
      this.mode = params['mode'] || 'add';
      this.userId = params['id'] ? Number(params['id']) : null;

      if ((this.isEditMode || this.isViewMode) && this.userId) {
        this.loadUser(this.userId);
      }
    });
  }
  onReset() {
    this.userForm.reset();
  }

  private loadUser(id: number) {
    this.userService.getUserById(id).subscribe((user) => {
      if (!user) {
        this.router.navigate(['/user']);
        return;
      }

      this.userForm.patchValue(user);

      if (this.isViewMode) {
        this.userForm.disable();
      } else {
        this.userForm.enable();
      }
    });
  }
}
