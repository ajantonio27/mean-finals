import { Component } from '@angular/core';
import { ItemsComponent } from './components/items/items';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemsComponent],
  template: `<app-items></app-items>`,
})
export class App {
  title = 'mean-crud';
}
