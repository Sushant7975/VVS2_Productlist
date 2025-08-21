import { Routes } from '@angular/router';
// import { Productlist } from './productlist/productlist';
import { CardList } from './card-list/card-list';
import { Groom } from './groom/groom';
import { Productlisting } from './productlisting/productlisting';
import { Bride } from './bride/bride';
import { Jewellery } from './jewellery/jewellery';

export const routes: Routes = [

    // {
    //     path: '',
    //     component: Productlist
    // }

    {
        path: '',
        component: CardList
    },
    {
        path: 'groom_wear',
        component: Groom
    },
    {
        path: 'bride_wear',
        component: Bride
    },
    {
        path: 'jewellery',
        component: Jewellery
    },

     {
        path:'productlisting',
        component:Productlisting
    }
];
