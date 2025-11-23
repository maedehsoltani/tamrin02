import { Routes } from '@angular/router';
import { Publictemplate } from './+Pages/+Public/publictemplate/publictemplate';
import { PrivatTemplate } from './+Pages/+private/privat-template/privat-template';
import { HomePage } from './+Pages/+Public/home-page/home-page';
import { AboutPage } from './+Pages/+Public/about-page/about-page';
import { ContactPage } from './+Pages/+Public/contact-page/contact-page';
import { ProductPage } from './+Pages/+Public/product-page/product-page';
import { LoginPage } from './+Pages/+Public/login-page/login-page';
import { OrdersPage } from './+Pages/+private/orders-page/orders-page';
import { PRProductPage } from './+Pages/+private/prproduct-page/prproduct-page';
import { UserPage } from './+Pages/+private/user-page/user-page';
import { DoshboardPage } from './+Pages/+private/doshboard-page/doshboard-page';

export const routes: Routes = [
    {path:'public', component:Publictemplate, children:[
        {path:'home', component:HomePage},
        {path:'about', component:AboutPage},
        {path:'contact', component:ContactPage},
        {path:'product', component:ProductPage},
        {path:'login', component:LoginPage},
        {path:'', redirectTo:'home', pathMatch:'prefix'}, 
        {path:'**', redirectTo:'home'}
    ]}, 
    {path:'private', component:PrivatTemplate,children:[
        {path:'orders', component:OrdersPage}, 
        {path:'prproduct', component:PRProductPage},
        {path:'users', component:UserPage},
        {path:'doshboard', component:DoshboardPage},
        {path:'', redirectTo:'doshboard', pathMatch:'prefix'},
        {path:'**', redirectTo:'doshboard'}
        
    ]}, 
    {path:'', redirectTo:'public', pathMatch:'full'}, 
    {path:'**', redirectTo:'public'}
];
