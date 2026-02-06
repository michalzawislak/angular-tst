# Architektura Projektu

## Struktura Projektu

Projekt wykorzystuje **feature-based architecture** - każda funkcjonalność jest izolowana w swoim własnym module, co ułatwia skalowanie i utrzymanie kodu.

```
src/
├── app/
│   ├── core/              # Singleton services, guards, interceptors
│   │   ├── auth/          # Autentykacja
│   │   ├── api/           # API i mock layer
│   │   └── layout/        # Layout components
│   ├── shared/            # Reusable components, services
│   │   ├── components/    # Współdzielone komponenty
│   │   └── services/      # Współdzielone serwisy
│   └── features/          # Lazy-loaded feature modules
│       ├── auth/          # Moduł logowania
│       └── dashboard/     # Moduł dashboard
├── styles/                # Globalna architektura SCSS
└── environments/          # Konfiguracja środowisk
```

## Path Aliases

Projekt korzysta z path aliases dla czytelniejszych importów:

```typescript
import { AuthService } from '@core/auth/services/auth.service';
import { SearchBarComponent } from '@shared/components/search-bar/search-bar.component';
import { LoginComponent } from '@features/auth/login/login.component';
import { environment } from '@environments/environment';
```

## Jak Dodać Nową Feature

### 1. Utworzenie struktury folderów

```bash
mkdir -p src/app/features/your-feature/{components,services,models}
```

### 2. Utworzenie głównego komponentu

`src/app/features/your-feature/your-feature.component.ts`:

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-your-feature',
  standalone: true,
  imports: [],
  templateUrl: './your-feature.component.html',
  styleUrl: './your-feature.component.scss'
})
export class YourFeatureComponent {}
```

### 3. Utworzenie routing

`src/app/features/your-feature/your-feature.routes.ts`:

```typescript
import { Routes } from '@angular/router';
import { YourFeatureComponent } from './your-feature.component';

export const YOUR_FEATURE_ROUTES: Routes = [
  {
    path: '',
    component: YourFeatureComponent
  }
];
```

### 4. Dodanie do głównego routingu

`src/app/app.routes.ts`:

```typescript
{
  path: 'your-feature',
  loadChildren: () => import('./features/your-feature/your-feature.routes')
    .then(m => m.YOUR_FEATURE_ROUTES)
}
```

### 5. Dodanie do menu (opcjonalnie)

W `MenuService` możesz dodać nową pozycję menu:

```typescript
this.menuService.addMenuItem({
  id: 'your-feature',
  label: 'Your Feature',
  route: '/your-feature'
});
```

## Konwencje Stylowania (SCSS + BEM)

### Struktura komponentu

Każdy komponent ma swój własny plik SCSS:

```
component-name.component.ts
component-name.component.html
component-name.component.scss
```

### BEM Naming Convention

```scss
.component-name {
  // Block
  
  &__element {
    // Element
    
    &--modifier {
      // Modifier
    }
  }
}
```

### Przykład

```scss
// user-card.component.scss
@import '../../styles/variables';
@import '../../styles/mixins';

.user-card {
  @include card;
  
  &__avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
  }
  
  &__name {
    font-size: $font-size-lg;
    font-weight: 600;
    color: var(--color-text);
  }
  
  &--featured {
    border: 2px solid var(--color-primary);
  }
}
```

## State Management z Signals

### W serwisach

```typescript
import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Private state
  private _items = signal<Item[]>([]);
  
  // Public readonly access
  items = this._items.asReadonly();
  
  // Computed values
  itemsCount = computed(() => this._items().length);
  
  // Methods to update state
  addItem(item: Item): void {
    this._items.update(items => [...items, item]);
  }
}
```

### W komponentach

```typescript
import { Component, inject } from '@angular/core';

@Component({
  // ...
})
export class MyComponent {
  private dataService = inject(DataService);
  
  // Direct access to signals
  items = this.dataService.items;
  count = this.dataService.itemsCount;
}
```

## Autentykacja i Guards

### Użycie authGuard

```typescript
{
  path: 'protected',
  canActivate: [authGuard],
  loadChildren: () => import('./features/protected/protected.routes')
}
```

### Użycie roleGuard

```typescript
import { roleGuard } from '@core/auth/guards/role.guard';
import { UserRole } from '@core/auth/models/user.model';

{
  path: 'admin',
  canActivate: [roleGuard([UserRole.ADMIN])],
  loadChildren: () => import('./features/admin/admin.routes')
}
```

### Dostęp do currentUser w komponencie

```typescript
import { Component, inject } from '@angular/core';
import { AuthService } from '@core/auth/services/auth.service';

@Component({
  // ...
})
export class MyComponent {
  private authService = inject(AuthService);
  
  currentUser = this.authService.currentUser;
  isAuthenticated = this.authService.isAuthenticated;
}
```

## Mock API

### Aktywacja/Deaktywacja

W pliku `src/environments/environment.ts`:

```typescript
export const environment = {
  useMockApi: true,  // true = mock, false = real backend
  apiUrl: 'http://localhost:3000/api'
};
```

### Dodanie nowego mock endpoint

W `src/app/core/api/services/mock-api.service.ts`:

```typescript
handleRequest(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
  // Dodaj nowy endpoint
  if (req.url.includes('/your-endpoint') && req.method === 'GET') {
    return this.handleYourEndpoint(req);
  }
  
  // ...
}

private handleYourEndpoint(req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
  return of(new HttpResponse({
    status: 200,
    body: { data: 'mock data' }
  })).pipe(delay(300));
}
```

## Testowanie (Jest)

### Unit test serwisu

```typescript
import { TestBed } from '@angular/core/testing';
import { YourService } from './your.service';

describe('YourService', () => {
  let service: YourService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [YourService]
    });
    service = TestBed.inject(YourService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should do something', () => {
    const result = service.doSomething();
    expect(result).toBe(expectedValue);
  });
});
```

### Uruchamianie testów

```bash
# Wszystkie testy
npm test

# Testy w trybie watch
npm run test:watch

# Testy z coverage
npm test -- --coverage
```

## HTTP Requests

### Używanie ApiService

```typescript
import { Component, inject } from '@angular/core';
import { ApiService } from '@core/api/services/api.service';

@Component({
  // ...
})
export class MyComponent {
  private api = inject(ApiService);
  
  loadData(): void {
    this.api.get<DataType>('/endpoint').subscribe({
      next: (data) => console.log(data),
      error: (error) => console.error(error)
    });
  }
  
  saveData(data: DataType): void {
    this.api.post('/endpoint', data).subscribe({
      next: () => console.log('Saved'),
      error: (error) => console.error(error)
    });
  }
}
```

## Performance Best Practices

### 1. Lazy Loading

Wszystkie features są lazy-loaded - bundle jest ładowany tylko gdy użytkownik przechodzi do danej strony.

### 2. OnPush Change Detection

Komponenty używające Signals automatycznie korzystają z OnPush:

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### 3. TrackBy w *ngFor

```typescript
@for (item of items(); track item.id) {
  <div>{{ item.name }}</div>
}
```

## TypeScript Guidelines

### 1. Nie używaj `any`

```typescript
// ❌ Źle
function process(data: any) {}

// ✅ Dobrze
function process(data: unknown) {
  if (typeof data === 'string') {
    // type narrowing
  }
}

// ✅ Najlepiej
interface DataType {
  id: string;
  name: string;
}
function process(data: DataType) {}
```

### 2. Używaj strict mode

Projekt ma włączony `strict: true` w `tsconfig.json`.

### 3. Preferuj interfaces nad types

```typescript
// ✅ Preferowane
interface User {
  id: string;
  name: string;
}

// Tylko gdy potrzebne union/intersection
type Status = 'pending' | 'active' | 'inactive';
```

## Deployment

### Development

```bash
npm start
```

### Production Build

```bash
npm run build
```

Pliki produkcyjne będą w folderze `dist/angular-tst/`.

## Rozszerzanie Projektu

### Dodanie nowego interceptora

1. Utwórz plik w `src/app/core/api/interceptors/`
2. Dodaj do `app.config.ts`:

```typescript
provideHttpClient(
  withInterceptors([
    mockApiInterceptor,
    authInterceptor,
    yourNewInterceptor,
    errorInterceptor
  ])
)
```

### Dodanie globalnego SCSS mixin

Dodaj w `src/styles/_mixins.scss`:

```scss
@mixin your-mixin {
  // styles
}
```

Używaj w komponentach:

```scss
@import '../../styles/mixins';

.component {
  @include your-mixin;
}
```

### Dodanie nowego shared component

```bash
# Utwórz folder
mkdir -p src/app/shared/components/your-component

# Utwórz pliki
touch src/app/shared/components/your-component/your-component.component.{ts,html,scss}
```

Pamiętaj o `standalone: true` i dodaniu do `imports` w komponencie, który go używa.
