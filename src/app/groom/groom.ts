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
  color: 'Black' | 'White' | 'Red' | 'Blue' | 'Green' | 'Cream' | 'Maroon' | 'Ivory' | 'Off White' | 'Grey' | 'Beige';
  sizes: Array<'XS' | 'S' | 'M' | 'L' | 'XL'>;
};

@Component({
  selector: 'app-groom',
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
  templateUrl: './groom.html',
  styleUrl: './groom.css'
})
export class Groom {

  // --- Mock Data (prices converted to numbers, ₹ removed) ---
  readonly products = signal<Product[]>([
    {
      id: 'p1',
      name: 'Indian Wedding Indowestern',
      price: 21760,
      image:
        'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRLER5_V_Q4rFE68pz2qeoT2IqVluStxqcXiXXjIHrfiAaHVmoP095Iw7n83FdyMg7VYajywOzBrkVL1wXC1HpoHTLCLU_6789gw5C-aweh',
      color: 'Ivory',
      sizes: ['S', 'M', 'L'],
    },
    {
      id: 'p2',
      name: 'Men Cream Brocade Sherwani',
      price: 19999,
      image:
        'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR-KF8lRVVh1Wx-6atORD4Rry9bEgXq3wG54qD9SWjwUtH8tBAb-53gUEDv-TxamwRFkkDjKSwtCpMbpp59VKPODkDcjFPyn3L9U5CLTRo',
      color: 'Cream',
      sizes: ['M', 'L', 'XL'],
    },
    {
      id: 'p3',
      name: 'Waistcoats',
      price: 6499,
      image: 'https://imagescdn.allensolly.com/img/app/product/3/39708283-14579126.jpg?auto=format&w=390',
      color: 'Grey',
      sizes: ['S', 'M', 'L'],
    },
    {
      id: 'p4',
      name: 'Silk Sherwani Set',
      price: 23000,
      image:
        'https://staticm247.kalkifashion.com/media/catalog/product/b/l/black_silk_sherwani_set_with_embroidery_and_bead_work-sg299843_6_.jpg?w=500',
      color: 'Black',
      sizes: ['M', 'L', 'XL'],
    },
    {
      id: 'p5',
      name: 'Cream Waistcoats',
      price: 5460,
      image: 'https://imagescdn.vanheusenindia.com/img/app/product/5/587140-14626846.jpg?auto=format&w=390',
      color: 'Cream',
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'p6',
      name: 'Y-Back Style Suspenders',
      price: 4998,
      image:
        'https://i0.wp.com/www.tuxedosonline.com/wp-content/uploads/2024/02/unnamed-12.jpeg?fit=1333%2C2000&ssl=1',
      color: 'Black',
      sizes: ['S', 'M', 'L'],
    },
    {
      id: 'p7',
      name: "Men's Self Patterned Kurta Set",
      price: 4999,
      image:
        'https://manyavar.scene7.com/is/image/manyavar/SDES1175_307-Maroon_401.1084_29-07-2024-17-10:650x900',
      color: 'Maroon',
      sizes: ['M', 'L'],
    },
    {
      id: 'p8',
      name: 'Ivory Indo Western set',
      price: 23812,
      image:
        'https://pictures.kartmax.in/inside/live/1200x1200/quality=6/sites/9s145MyZrWdIAwpU0JYS/product-images/off_white_lavish_raw_silk_indo_western_for_men_17328630488596_copy.jpg',
      color: 'Ivory',
      sizes: ['M', 'L', 'XL'],
    },
    {
      id: 'p9',
      name: 'Mens pitch Jodhpuri',
      price: 13320,
      image: 'https://i.pinimg.com/736x/ea/21/4f/ea214f370f6bd9bc37c0237a8a25a033.jpg',
      color: 'Beige',
      sizes: ['S', 'M', 'L'],
    },
    {
      id: 'p10',
      name: 'Luxe Three Piece Solid Formal Suit',
      price: 14999,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRdtN4UMmwejbR1V7fE4SaQsHAQjm8BZErVdi3qsfN83JKgMO69L1ziM1_5oCAgIY3w7Y&usqp=CAU',
      color: 'Black',
      sizes: ['M', 'L', 'XL'],
    },
    {
      id: 'p11',
      name: 'Men Sherwani Churidar Set',
      price: 11000,
      image:
        'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTqDFcK3_lOzJtTy8rwyIfIzWNJpNoy8xr6Isi1ZLhj90buA473NrVCs1cP6axGHE-23MC-uGuthXTCpXDfjA1FQeZTDz18xdN7FIY308KmxjyguRVn6ICV',
      color: 'White',
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'p12',
      name: 'Modi Jacket for Kurta Pajama',
      price: 3000,
      image: 'https://sethnik.com/wp-content/uploads/2023/01/Designer-Elegant-Nehru-Modi-Jacket-with-Kurta-Pajama-Set-2.jpg',
      color: 'Green',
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
    { id: 'r5', label: '₹10000+', min: 10000, max: 55000 }
  ];

  readonly colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Cream', 'Maroon', 'Ivory', 'Off White', 'Grey', 'Beige'] as const;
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

