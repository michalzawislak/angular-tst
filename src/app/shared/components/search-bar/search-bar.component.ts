import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchService } from '@shared/services/search.service';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {
  private searchService = inject(SearchService);
  
  searchQuery = this.searchService.query;
  searchResults = this.searchService.results;
  isSearching = this.searchService.isSearching;
  
  onSearchChange(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.searchService.search(query);
  }
  
  clearSearch(): void {
    this.searchService.clearSearch();
  }
}
