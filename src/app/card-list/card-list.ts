import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSliderModule } from '@angular/material/slider';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-list',
  imports: [ FormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatListModule,
    MatExpansionModule,
    MatSliderModule, CommonModule, RouterLink ],
  templateUrl: './card-list.html',
  styleUrl: './card-list.css'
})
export class CardList {

  sidebarOpened = true;
  searchQuery = '';
  // maxPrice = 2000;

  categories = ['Clothing', 'Jewellery', 'Pooja Items', 'Gifts'];
  brands = ['Brand A', 'Brand B', 'Brand C'];
  prices = ['0-1000', '1000-5000', '5000-10000', '10000+']

  selectedCategories: string[] = [];
  selectedBrands: string[] = [];
  maxPrice: string[]= [];

  products = [
    { name: 'Bridal Wear',  image: 'https://symphonyevents.com.au/wp-content/uploads/2022/11/JKHinduWeddingHighRes-253-scaled.jpg', route:'bride_wear' },
    { name: 'Groom Wear',  image: 'https://www.oyorooms.com/blog/wp-content/uploads/2018/02/shutterstock_1060564139.jpg', route:'groom_wear' },
    { name: 'Jewellery',  image: 'https://www.sneharateria.com/cdn/shop/articles/theweddingcorp_1200x1200.png?v=1676527615', route:'jewellery' },
    { name: 'Gifts',  image: 'https://images.meesho.com/images/products/474385114/inzqu_512.webp' },
    { name: 'Photos & Videography',  image: 'https://cdn-blog.superprof.com/blog_in/wp-content/uploads/2020/01/in-photo-photo-1.jpg' },
    { name: 'Beauty & Makeover',  image: 'https://hdmakeover.com/wp-content/uploads/2023/06/Indian-Wedding-Makeup-Look.jpg' },
    { name: 'Event Decoration', image: 'https://i.pinimg.com/originals/62/69/35/626935810a3c9dad9373bf1d181b8b3d.png' },
     { name: 'Catering Services',  image: 'https://5.imimg.com/data5/YK/LH/MY-49574912/platinum-package-500x500.jpg' },
    { name: 'Astrology Services',  image: 'https://neuastro.com/assets/images/news/match.webp' },
    { name: 'Pooja Items',  image: 'https://m.media-amazon.com/images/I/A13zCfRAbnL.jpg' },
    { name: 'Bartan Sets',  image: 'https://shivshaktiarts.in/cdn/shop/products/PUJATHALISET7PCS-11_05fb46a3-470b-496a-908d-0489277f9435.jpg?v=1667575139' },
     { name: 'Vendors',  image: 'https://wedsites-blog-images.s3.ap-southeast-2.amazonaws.com/20241202171746/wedsites-blog-how-to-research-and-choose-your-wedding-vendors.jpg' },
  ];

  toggleSidebar() {
    this.sidebarOpened = !this.sidebarOpened;
  }

}
