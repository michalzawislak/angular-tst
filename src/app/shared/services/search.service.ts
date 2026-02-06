import { Injectable, signal } from '@angular/core';
import { debounceTime, Subject } from 'rxjs';

export interface SearchResult {
  id: string;
  title: string;
  link: string;
  type: string;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  query = signal('');
  results = signal<SearchResult[]>([]);
  isSearching = signal(false);
  
  private searchSubject = new Subject<string>();
  
  constructor() {
    this.searchSubject
      .pipe(debounceTime(300))
      .subscribe(query => this.performSearch(query));
  }
  
  search(query: string): void {
    this.query.set(query);
    
    if (!query.trim()) {
      this.results.set([]);
      return;
    }
    
    this.isSearching.set(true);
    this.searchSubject.next(query);
  }
  
  private performSearch(query: string): void {
    const mockResults: SearchResult[] = [
      { id: '1', title: 'Dashboard', link: '/dashboard', type: 'page' },
      { id: '2', title: 'Profil użytkownika', link: '/profile', type: 'page' },
      { id: '3', title: 'Ustawienia', link: '/settings', type: 'page' }
    ].filter(result => 
      result.title.toLowerCase().includes(query.toLowerCase())
    );
    
    setTimeout(() => {
      this.results.set(mockResults);
      this.isSearching.set(false);
    }, 200);
  }
  
  clearSearch(): void {
    this.query.set('');
    this.results.set([]);
  }
}
