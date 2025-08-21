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
  choice: 'Bracelets' | 'Rings' | 'Necklace' | 'Diamond' | 'Earrings' | 'Pearls' ;
  // sizes: Array<'XS' | 'S' | 'M' | 'L' | 'XL'>;
};

@Component({
  selector: 'app-jewellery',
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
  templateUrl: './jewellery.html',
  styleUrl: './jewellery.css'
})
export class Jewellery {

  // --- Mock Data (prices converted to numbers, ₹ removed) ---
    readonly products = signal<Product[]>([
      {
        id: 'p1',
        name: 'Blue Stone Ring',
        price: 29999,
        image:
          'https://kinclimg3.bluestone.com/f_jpg,c_scale,w_828,q_80,b_rgb:f0f0f0/giproduct/BIDG0319R180_YAA18DIG6XXXXXXXX_ABCD00-PICS-00001-1024-66194.png',
        choice: 'Rings',
        
      },
      {
        id: 'p2',
        name: 'The Spencer Ring',
        price: 51440,
        image:
          'https://kinclimg9.bluestone.com/f_jpg,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BIDG0360R16_YAA18DIG6XXXXXXXX_ABCD00-PICS-00001-1024-85182.png',
        choice: 'Rings',
        
      },
      {
        id: 'p3',
        name: 'Flickery Floret Diamond Stud Earrings',
        price: 6499,
        image: 'https://www.candere.com/media/jewellery/images/C022345_1.jpeg',
        choice: 'Diamond',
        
      },
      {
        id: 'p4',
        name: 'White Pearls Gold Plated Jewellery',
        price: 324999,
        
        image: 'https://rukminim2.flixcart.com/image/704/844/ku5ufm80/jewellery-set/f/k/o/w-na-wp-133-white-white-pearl-original-imag7ct9zkz9gtca.jpeg?q=90&crop=false',
        choice: 'Pearls',
        
      },
      {
        id: 'p5',
        name: 'Sterling Silver Byzantine Chain Bracelet',
        price: 9999,
        image: 'https://www.truesilver.co.in/cdn/shop/files/1_1efba434-fa42-4286-9dbe-9e3ca42baefa.jpg?v=1697518118',
        choice: 'Bracelets',
       
      },
      {
        id: 'p6',
        name: 'Yellow Gold Beautiful Bird Bracelet For Women',
        price: 14999,
        image:
          'https://m.media-amazon.com/images/I/51tvZx1F+9L.jpg',
        choice: 'Bracelets',
        
      },
      {
        id: 'p7',
        name: "American Diamond Gold Polish Jewellery Set",
        price: 102000,
        image:
          'https://5.imimg.com/data5/JL/WS/GL/SELLER-11123886/indian-bridal-jewelry-sets-500x500.jpeg',
        choice: 'Necklace',
        
      },
      {
        id: 'p8',
        name: 'Maharani Jewellery Set',
        price: 225812,
        image:
          'https://radhejewellery.in/cdn/shop/files/RJBR-38_2_grande.jpg?v=1695744886',
        choice: 'Necklace',
       
      },
      {
        id: 'p9',
        name: 'Diamond Bridal Set',
        price: 153320,
        image: 'https://www.urvaa.com/wp-content/uploads/2024/02/IMG-20240412-WA1648-scaled.jpg',
        choice: 'Diamond',
        
      },
      {
        id: 'p10',
        name: 'Wedding Antique Jewellery Set',
        price: 254999,
        image:
          'https://www.littlefingersindia.com/wp-content/uploads/2022/05/LFbridalset167.jpg',
        choice: 'Necklace',
        
      },
      {
        id: 'p11',
        name: 'Polki Wedding Jewellery',
        price: 71000,
        image:
          'https://i2.wp.com/wittyvows.com/wp-content/uploads/2020/03/infinite-memories-e1584970506980.jpg?resize=500%2C333',
        choice: 'Necklace',
       
      },
      {
        id: 'p12',
        name: 'Verve Drop Gold Earrings',
        price: 30999,
        image:
          'https://www.tanishq.co.in/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwb8d128eb/images/hi-res/51K2I2SALAGA00_1.jpg',
        choice: 'Earrings',
        
      },
    ]);
  
    // --- Filters ---
    readonly priceRanges: PriceRange[] = [
      { id: 'all', label: 'All Price' },
      { id: 'r1', label: '₹5000 - ₹10000', min: 5000, max: 10000 },
      { id: 'r2', label: '₹10000 - ₹30000', min: 10000, max: 30000 },
      { id: 'r3', label: '₹40000 - ₹80000', min: 40000, max: 80000 },
      { id: 'r4', label: '₹80000 - ₹150000', min: 80000, max: 150000 },
      { id: 'r5', label: '₹150000+', min: 150000, max: 555000 }
    ];
  
    readonly choices = ['Bracelets', 'Necklace', 'Diamond', 'Rings', 'Earrings', 'Pearls'] as const;
    
  
    searchControl = new FormControl('', { nonNullable: true });
    sortControl = new FormControl<'latest' | 'popularity' | 'rating' | 'priceLowHigh' | 'priceHighLow'>('latest', { nonNullable: true });
  
    // state as signals
    readonly selectedPriceRangeIds = signal<Set<string>>(new Set(['all']));
    readonly selectedChoices = signal<Set<string>>(new Set());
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
    toggleChoice(choice: string) {
      const set = new Set(this.selectedChoices());
      set.has(choice) ? set.delete(choice) : set.add(choice);
      this.selectedChoices.set(set);
    }
    toggleSize(size: string) {
      const set = new Set(this.selectedSizes());
      set.has(size) ? set.delete(size) : set.add(size);
      this.selectedSizes.set(set);
    }
    clearFilters() {
      this.selectedPriceRangeIds.set(new Set(['all']));
      this.selectedChoices.set(new Set());
      this.selectedSizes.set(new Set());
      this.searchControl.setValue('');
      this.sortControl.setValue('latest');
    }
  
    readonly filtered = computed(() => {
      const term = (this.searchControl.value || '').toLowerCase().trim();
      const activePriceIds = this.selectedPriceRangeIds();
      const activeChoices = this.selectedChoices();
      // const activeSizes = this.selectedSizes();
  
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
  
        // Choice
        const matchesChoice = activeChoices.size === 0 || activeChoices.has(p.choice);
  
  
        return matchesSearch && matchesPrice && matchesChoice 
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
