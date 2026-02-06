import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <div class="settings-container">
      <h1>Ustawienia</h1>
      
      <div class="settings-section">
        <h2>Wygląd</h2>
        <div class="settings-card">
          <div class="setting-item">
            <label for="theme">Motyw:</label>
            <select id="theme" [value]="theme()" (change)="changeTheme($event)">
              <option value="light">Jasny</option>
              <option value="dark">Ciemny</option>
            </select>
          </div>
        </div>
      </div>
      
      <div class="settings-section">
        <h2>Powiadomienia</h2>
        <div class="settings-card">
          <div class="setting-item">
            <label>
              <input 
                type="checkbox" 
                [checked]="emailNotifications()"
                (change)="toggleEmailNotifications()"
              />
              Powiadomienia email
            </label>
          </div>
          
          <div class="setting-item">
            <label>
              <input 
                type="checkbox"
                [checked]="pushNotifications()"
                (change)="togglePushNotifications()"
              />
              Powiadomienia push
            </label>
          </div>
        </div>
      </div>
      
      <p class="info-text">
        To jest przykładowa strona ustawień. Możesz ją rozbudować o dodatkowe opcje konfiguracyjne.
      </p>
    </div>
  `,
  styles: [`
    @import '../../../styles/variables';
    @import '../../../styles/mixins';

    .settings-container {
      max-width: 800px;
      margin: 0 auto;
      
      h1 {
        margin-bottom: $spacing-lg;
      }
    }

    .settings-section {
      margin-bottom: $spacing-xl;
      
      h2 {
        font-size: $font-size-lg;
        margin-bottom: $spacing-md;
        color: var(--color-text-secondary);
      }
    }

    .settings-card {
      @include card;
      display: flex;
      flex-direction: column;
      gap: $spacing-md;
    }

    .setting-item {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-sm 0;
      
      label {
        flex: 1;
        font-weight: 500;
        color: var(--color-text);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: $spacing-sm;
      }
      
      select {
        padding: $spacing-xs $spacing-sm;
        border: 1px solid var(--color-border);
        border-radius: 4px;
        font-size: $font-size-sm;
        
        &:focus {
          outline: none;
          border-color: var(--color-primary);
        }
      }
      
      input[type="checkbox"] {
        width: 18px;
        height: 18px;
        cursor: pointer;
      }
    }

    .info-text {
      color: var(--color-text-secondary);
      font-size: $font-size-sm;
      font-style: italic;
    }
  `]
})
export class SettingsComponent {
  theme = signal('light');
  emailNotifications = signal(true);
  pushNotifications = signal(false);
  
  changeTheme(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.theme.set(value);
    console.log('Theme changed to:', value);
  }
  
  toggleEmailNotifications(): void {
    this.emailNotifications.update(value => !value);
    console.log('Email notifications:', this.emailNotifications());
  }
  
  togglePushNotifications(): void {
    this.pushNotifications.update(value => !value);
    console.log('Push notifications:', this.pushNotifications());
  }
}
