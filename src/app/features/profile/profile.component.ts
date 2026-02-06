import { Component, inject } from '@angular/core';
import { AuthService } from '@core/auth/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="profile-container">
      <h1>Profil użytkownika</h1>
      
      @if (currentUser(); as user) {
        <div class="profile-card">
          <div class="profile-field">
            <label>ID:</label>
            <span>{{ user.id }}</span>
          </div>
          
          <div class="profile-field">
            <label>Imię i nazwisko:</label>
            <span>{{ user.name }}</span>
          </div>
          
          <div class="profile-field">
            <label>Email:</label>
            <span>{{ user.email }}</span>
          </div>
          
          <div class="profile-field">
            <label>Rola:</label>
            <span class="role-badge">{{ user.role }}</span>
          </div>
        </div>
      }
      
      <p class="info-text">
        To jest przykładowa strona profilu. Możesz ją rozbudować o edycję danych, zmianę hasła, etc.
      </p>
    </div>
  `,
  styles: [`
    @import '../../../styles/variables';
    @import '../../../styles/mixins';

    .profile-container {
      max-width: 800px;
      margin: 0 auto;
      
      h1 {
        margin-bottom: $spacing-lg;
      }
    }

    .profile-card {
      @include card;
      display: flex;
      flex-direction: column;
      gap: $spacing-md;
      margin-bottom: $spacing-lg;
    }

    .profile-field {
      display: flex;
      gap: $spacing-md;
      padding: $spacing-sm 0;
      border-bottom: 1px solid var(--color-border);
      
      &:last-child {
        border-bottom: none;
      }
      
      label {
        font-weight: 600;
        color: var(--color-text-secondary);
        min-width: 150px;
      }
      
      span {
        color: var(--color-text);
      }
    }

    .role-badge {
      display: inline-block;
      padding: 4px 12px;
      background-color: var(--color-primary);
      color: var(--color-text-light);
      border-radius: 12px;
      font-size: $font-size-xs;
      text-transform: uppercase;
    }

    .info-text {
      color: var(--color-text-secondary);
      font-size: $font-size-sm;
      font-style: italic;
    }
  `]
})
export class ProfileComponent {
  private authService = inject(AuthService);
  currentUser = this.authService.currentUser;
}
