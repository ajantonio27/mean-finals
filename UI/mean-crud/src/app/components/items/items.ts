import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './items.html',
  styleUrl: './items.css'
})
export class ItemsComponent implements OnInit {
  items: any[] = [];
  newItem = { name: '', description: '', category: '', price: null as number | null };
  editingItem: any = null;
  searchText: string = '';
  filterCategory: string = '';

  constructor(private itemService: ItemService) {}

  ngOnInit() { this.loadItems(); }

  loadItems() {
    this.itemService.getAll().subscribe((data: any[]) => this.items = data);
  }

  // FILTERED ITEMS GETTER
  get filteredItems() {
    return this.items.filter(item => {
      const matchSearch =
        item.name?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.description?.toLowerCase().includes(this.searchText.toLowerCase());
      const matchCategory =
        this.filterCategory === '' ||
        item.category?.toLowerCase() === this.filterCategory.toLowerCase();
      return matchSearch && matchCategory;
    });
  }

  // UNIQUE CATEGORIES for dropdown
  get categories() {
    return [...new Set(this.items.map(item => item.category).filter(Boolean))];
  }

  addItem() {
    if (!this.newItem.name) return;
    this.itemService.create(this.newItem).subscribe(() => {
      this.newItem = { name: '', description: '', category: '', price: null };
      this.loadItems();
    });
  }

  startEdit(item: any) { this.editingItem = { ...item }; }

  saveEdit() {
    this.itemService.update(this.editingItem._id, this.editingItem).subscribe(() => {
      this.editingItem = null;
      this.loadItems();
    });
  }

  cancelEdit() { this.editingItem = null; }

  deleteItem(id: string) {
    if (confirm('Delete this item?')) {
      this.itemService.delete(id).subscribe(() => this.loadItems());
    }
  }
}
