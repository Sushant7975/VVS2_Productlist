import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Cart {
    private cart: any[] = [];

  addToCart(product: any) {
     const existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  getCart() {
    return this.cart;
  }
  clearCart() {
    this.cart = [];
  }
}


