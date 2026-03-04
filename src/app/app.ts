import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  searchQuery = '';
  onExplore() {
    if (this.searchQuery.trim()) {
      alert(`Exploring: ${this.searchQuery}... (demo)`);
      // In real app: API call or navigation
    }
  }
}