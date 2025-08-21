import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardList } from './card-list/card-list';

// import { Cartpage } from "./cartpage/cartpage";
// import { Checkoutpage } from "./checkoutpage/checkoutpage";
// import { Productdetail } from "./productdetail/productdetail";
// import { Productlisting } from "./productlisting/productlisting";
// import { Vendorlisting } from "./vendorlisting/vendorlisting";
// import { EditList } from './edit-list/edit-list';
// import { CardList } from './card-list/card-list';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'vadhuvarsuchika';
  
}
