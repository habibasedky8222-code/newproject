import { Component } from '@angular/core';
import { User } from '../../core/models/user.model';
import { Auth } from '../../core/auth';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class RegisterComponent {
  name='';
  role='';
  email = '';
  password = '';
  confirmPassword = '';
  error = '';

  constructor(private auth: Auth, private router: Router) {}

  register(): void {
    const name= this.name.trim();
    const role = this.role;
    const email = this.email.trim();
    const password = this.password.trim();
    const confirmPassword = this.confirmPassword.trim();


    if (!this.name.trim() || !this.role) {
  this.error = 'Name and role are required';
  return;

}

    // Validate required fields
    if (!email || !password || !confirmPassword) {
      this.error = 'All fields are required';
      return;
    }

    // Validate password match
    if (password !== confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    const user: User = { name, role, email, password };

    // Try registering via service
    const success = this.auth.register(user);

    if (success) {
      // Save user to localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', email);

      this.router.navigate(['/user']);
    } else {
      this.error = 'Email already registered';
    }
  }
}
