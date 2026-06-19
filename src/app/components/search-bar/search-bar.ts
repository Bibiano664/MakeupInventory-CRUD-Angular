import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html'
})
export class SearchBar {
  @Input() placeholder = 'Buscar...';
  @Input() query = '';
  @Output() queryChange = new EventEmitter<string>();

  onQueryChange(value: string): void {
    this.query = value;
    this.queryChange.emit(value);
  }

  clearSearch(): void {
    this.onQueryChange('');
  }
}
