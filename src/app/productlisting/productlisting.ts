import { Component } from '@angular/core';
import { Cart } from '../cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-productlisting',
  imports: [],
  templateUrl: './productlisting.html',
  styleUrl: './productlisting.css'
})
export class Productlisting {
products = [
    { id: 1, name: 'Bridal Lehenga Choli with Net Dupatta ',price: 30839.00 },
    { id: 2, name: 'Banana', price: 0.79 },
    { id: 3, name: 'Orange', price: 1.29 }
  ];

  cart: any[] = [];

  addToCart(product: any) {
    this.cart.push(product);
    console.log('Cart:', this.cart);
  }
}
