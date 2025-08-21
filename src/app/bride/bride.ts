import { Component } from '@angular/core';
import { computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

// Angular Material imports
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
import { MatTooltip } from '@angular/material/tooltip';

export type PriceRange = { id: string; label: string; min?: number; max?: number };
export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  color: 'Black' | 'White' | 'Red' | 'Blue' | 'Green' | 'Cream' | 'Maroon' | 'Ivory' | 'Off White' | 'Grey' | 'Beige' | 'Violet' | 'Pink'| 'Yellow' ;
  sizes: Array<'XS' | 'S' | 'M' | 'L' | 'XL'>;
};

@Component({
  selector: 'app-bride',
  standalone: true,
  imports: [ CommonModule,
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
    MatBadgeModule, MatTooltip ],
  templateUrl: './bride.html',
  styleUrl: './bride.css'
})
export class Bride {

   // --- Mock Data (prices converted to numbers, ₹ removed) ---
    readonly products = signal<Product[]>([
      {
        id: 'p1',
        name: 'Bridal Lehenga Choli with Net Dupatta',
        price: 30839,
        image:
          'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTaVtGRnuhZ0Pu7Ac4TCr0OxG7e53SeRkM4F04dR3n2iv8ADShmJ-Tb4RimHyZ1ilttY6hoqbtdKHvEeOO4fs5UJ4vTSlD8BoNaVrpI74brv4T3Lb6R_PZ3tg',
        color: 'Ivory',
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'p2',
        name: 'Red Velvet Lehenga',
        price: 39999,
        image:
          'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRQOFRgj2hJ9c8Ys6PVzL0DVBPJA0P-lYMYl7ZyilgUxH22r5Sk_iaPQBgpAb1LPTLiG41DIgr6v0Qm0Z6vapVGgT0vV-zhK_rGBazKJnGS5NxucVOZiKlS',
        color: 'Red',
        sizes: ['M', 'L', 'XL'],
      },
      {
        id: 'p3',
        name: 'Georgette Lehenga And Choli With Long Shrug',
        price: 4400,
        image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSOmlVEKSlSpvHB9X_Ns9OWKvDiJYtbMXrUkRd3f_1qGeZlnTj03nyQE1cFLRf_YosPpNjG-n84SL9zd3YpMhTci8qWB6OOOLVSj2k2BT97',
        color: 'Violet',
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'p4',
        name: 'Koskii Maroon Velvet Readymade Lehenga',
        price: 13000,
        image:
          'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcROCkyHjCmlAGgz-TgKswLKZjkIGnBbuUKI_MAEUEUy69lptCs-bNmpOVpf7GBPH-y2H7fpu4IzQGqkEs2vbx_Y-xNJ-h8ttprAwQYknO63AmmsSWXl6M_U-w',
        color: 'Maroon',
        sizes: ['M', 'L', 'XL'],
      },
      {
        id: 'p5',
        name: 'Odette Pink Organza',
        price: 5560,
        image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRuKd--QCfBYRjubleWe-JVcz5ctDdQArI0oGpdBao6VCFD3E41COuTisII_iMOH7V1X0IAlrelMQ5ZHgPjgDzfW1O_EbmkObqTCmFzwkk',
        color: 'Pink',
        sizes: ['S', 'M', 'L', 'XL'],
      },
      {
        id: 'p6',
        name: 'Umbrella Lehenga',
        price: 10998,
        image:
          'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQJQw9GMz1dmkJmaHASmbbljSpqa8xqRV37i1El238p-RcylL9VZLEroumhgzqy5MyfO3bl_WaMzTrJbTCUjjdY3AzXN8NaWbs4hH6NGC_6',
        color: 'Ivory',
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'p7',
        name: "Embroidered Work Womens Saree",
        price: 20114,
        image:
          'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSpApjJjidKbxd5eeDlv0YQ-0nKTJ-0A0Fjx_81w7v-7xYoOieSlIDPDFm1H3DSnRqfOjSP5zctFqdAlMACNN1ohwOptx3IA18EYpAOmNzz',
        color: 'Cream',
        sizes: ['M', 'L'],
      },
      {
        id: 'p8',
        name: 'Bridal Muhurtam Saree',
        price: 14812,
        image:
          'https://www.studio149fashion.com/cdn/shop/files/Untitled_design_27_756c12f1-c553-4954-811f-6ba8e203c8fe.png?v=1721111394&width=533',
        color: 'Ivory',
        sizes: ['M', 'L', 'XL'],
      },
      {
        id: 'p9',
        name: 'Yellow High-Rise Joggers',
        price: 9998,
        image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRTtzLhd3tjNTwK3XlRcAP3XFBgKckff4aHnSBGg3mMMkmh9a4cKTLj4agL54moOgejxkilzIpjO_8xqiRt_UC0LfBHAWmN0lZzB4kWDs-Yb-e4S5tcnWgJ',
        color: 'Yellow',
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'p10',
        name: 'Georgette Thread Embroidered Long Cape Set',
        price: 24999,
        image:
          'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQQT-35fBS300X753zAP67wAlT4_jdPGwwPLISmSUS82y5XCOxIGSPgL6254VNtJkQ8QzzR0sZRmtWvi6-et_eR5JOXmEp4yMFA7FP4QNed',
        color: 'Beige',
        sizes: ['M', 'L', 'XL'],
      },
      {
        id: 'p11',
        name: 'Beads and Stones Satin Saree',
        price: 15000,
        image:
          'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSBvEI1oobsZOumj5EDg87ENgIJvekhuQNTModFa6nwjIA7V79Tikaa5qMJiRzhYvog3ywlaJFldG2sxubDDgw_aqqyaIQ2f1mGCXlOBxA',
        color: 'Violet',
        sizes: ['S', 'M', 'L', 'XL'],
      },
      {
        id: 'p12',
        name: 'Pink Crepe Hand Foil Print Dress',
        price: 13000,
        image: 'https://5.imimg.com/data5/ECOM/Default/2024/4/414935503/HG/PC/RT/110401532/ahdrntfp-940-ff-20-2801-29-500x500.jpg',
        color: 'Pink',
        sizes: ['XS', 'S', 'M', 'L'],
      },
    ]);
  
    // --- Filters ---
    readonly priceRanges: PriceRange[] = [
      { id: 'all', label: 'All Price' },
      { id: 'r1', label: '₹2000 - ₹3000', min: 2000, max: 3000 },
      { id: 'r2', label: '₹4000 - ₹5000', min: 4000, max: 5000 },
      { id: 'r3', label: '₹6000 - ₹7000', min: 6000, max: 7000 },
      { id: 'r4', label: '₹8000 - ₹10000', min: 8000, max: 10000 },
      { id: 'r5', label: '₹10000+', min: 11000, max: 15000 }
    ];
  
    readonly colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Cream', 'Maroon', 'Ivory', 'Off White', 'Grey', 'Beige', 'Violet', 'Pink', 'Yellow'] as const;
    readonly sizes = ['XS', 'S', 'M', 'L', 'XL'] as const;
  
    searchControl = new FormControl('', { nonNullable: true });
    sortControl = new FormControl<'latest' | 'popularity' | 'rating' | 'priceLowHigh' | 'priceHighLow'>('latest', { nonNullable: true });
  
    // state as signals
    readonly selectedPriceRangeIds = signal<Set<string>>(new Set(['all']));
    readonly selectedColors = signal<Set<string>>(new Set());
    readonly selectedSizes = signal<Set<string>>(new Set());
  
    togglePrice(id: string) {
      const set = new Set(this.selectedPriceRangeIds());
      if (id === 'all') {
        set.clear();
        set.add('all');
      } else {
        set.delete('all');
        set.has(id) ? set.delete(id) : set.add(id);
        if (set.size === 0) set.add('all');
      }
      this.selectedPriceRangeIds.set(set);
    }
    toggleColor(color: string) {
      const set = new Set(this.selectedColors());
      set.has(color) ? set.delete(color) : set.add(color);
      this.selectedColors.set(set);
    }
    toggleSize(size: string) {
      const set = new Set(this.selectedSizes());
      set.has(size) ? set.delete(size) : set.add(size);
      this.selectedSizes.set(set);
    }
    clearFilters() {
      this.selectedPriceRangeIds.set(new Set(['all']));
      this.selectedColors.set(new Set());
      this.selectedSizes.set(new Set());
      this.searchControl.setValue('');
      this.sortControl.setValue('latest');
    }
  
    readonly filtered = computed(() => {
      const term = (this.searchControl.value || '').toLowerCase().trim();
      const activePriceIds = this.selectedPriceRangeIds();
      const activeColors = this.selectedColors();
      const activeSizes = this.selectedSizes();
  
      let items = this.products().filter((p) => {
        const matchesSearch = !term || p.name.toLowerCase().includes(term);
  
        // Price
        let matchesPrice = true;
        if (!activePriceIds.has('all')) {
          matchesPrice = false;
          for (const id of activePriceIds) {
            const r = this.priceRanges.find((x) => x.id === id);
            if (!r) continue;
            const ok = (r.min === undefined || p.price >= r.min) && (r.max === undefined || p.price <= r.max);
            if (ok) {
              matchesPrice = true;
              break;
            }
          }
        }
  
        // Color
        const matchesColor = activeColors.size === 0 || activeColors.has(p.color);
  
        // Size (any overlap)
        const matchesSize = activeSizes.size === 0 || p.sizes.some((s) => activeSizes.has(s));
  
        return matchesSearch && matchesPrice && matchesColor && matchesSize;
      });
  
      // Sort
      const sortBy = this.sortControl.value;
      items = [...items];
      switch (sortBy) {
        case 'priceLowHigh':
          items.sort((a, b) => a.price - b.price);
          break;
        case 'priceHighLow':
          items.sort((a, b) => b.price - a.price);
          break;
        case 'latest':
        case 'popularity':
        case 'rating':
        default:
          // demo: keep original order
          break;
      }
  
      return items;
    });
  
    addToCart(p: Product) {
      // demo handler – wire to your cart service/localStorage as needed
      alert(`Added to cart: ${p.name} (₹${p.price.toLocaleString('en-IN')})`);
    }
    
}
