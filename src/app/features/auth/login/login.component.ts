import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@core/auth/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  email = signal('');
  password = signal('');
  error = signal<string | null>(null);
  
  isLoading = this.authService.isLoading;
  
  onSubmit(): void {
    this.error.set(null);
    
    if (!this.email() || !this.password()) {
      this.error.set('Wypełnij wszystkie pola');
      return;
    }
    
    this.authService.login({
      email: this.email(),
      password: this.password()
    }).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error.set('Nieprawidłowy email lub hasło');
        console.error('Login error:', err);
      }
    });
  }
}
