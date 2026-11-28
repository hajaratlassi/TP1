import { Component, inject } from '@angular/core';
import { Catalogue } from './catalogue/catalogue';
import { CartService } from './services/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cartService = inject(CartService);

}