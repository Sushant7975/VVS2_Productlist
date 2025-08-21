import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';

type Product = {
  id?: string;
  name: string;
  price?: number;
  image: string;
  color?: string;
  sizes?: string[];
  route?: string;
};

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [ CommonModule,
    FormsModule,
    ReactiveFormsModule,
    // Material
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatCheckboxModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatChipsModule,
    MatBadgeModule,
    MatTooltipModule,
    ],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css'
})
export class Productlist {

  // --- State ---
  sidebarOpened = true;
  selectedCategory: 'home' | 'bride' | 'jewellery' = 'home';

  // --- Common filters ---
  searchControl = new FormControl('', { nonNullable: true });
  sortControl = new FormControl('latest', { nonNullable: true });
  selectedPriceRangeIds = signal<Set<string>>(new Set(['all']));
  selectedColors = signal<Set<string>>(new Set());
  selectedSizes = signal<Set<string>>(new Set());

  // --- Mock Data ---
  homeProducts: Product[] = [
    { name: 'Bridal Wear', image: '...', route: '' },
    { name: 'Groom Wear', image: '...', route: '' },
    { name: 'Jewellery', image: '...', route: '' },
    { name: 'Gifts', image: '...' },
    // etc…
  ];

  bridalProducts: Product[] = [
    { id: 'p1', name: 'Bridal Lehenga', price: 30000, image: '...', color: 'Ivory', sizes: ['S','M','L'] },
    { id: 'p2', name: 'Red Velvet Lehenga', price: 40000, image: '...', color: 'Red', sizes: ['M','L','XL'] },
    // etc…
  ];

  jewelleryProducts: Product[] = [
    { id: 'j1', name: 'Gold Necklace', price: 50000, image: '...', color: 'Gold' },
    { id: 'j2', name: 'Diamond Ring', price: 120000, image: '...', color: 'Silver' },
    // etc…
  ];

  // --- Filtering logic ---
  readonly filtered = computed(() => {
    const term = (this.searchControl.value || '').toLowerCase().trim();
    let items: Product[] = [];

    if (this.selectedCategory === 'home') {
      items = this.homeProducts;
    } else if (this.selectedCategory === 'bride') {
      items = this.bridalProducts;
    } else if (this.selectedCategory === 'jewellery') {
      items = this.jewelleryProducts;
    }

    return items.filter(p =>
      !term || p.name.toLowerCase().includes(term)
    );
  });

  toggleSidebar() {
    this.sidebarOpened = !this.sidebarOpened;
  }

  switchCategory(cat: 'home' | 'bride' | 'jewellery') {
    this.selectedCategory = cat;
    this.searchControl.setValue('');
  }

  addToCart(p: Product) {
    alert(`Added to cart: ${p.name}`);
  }

}
