import { Routes } from '@angular/router';
import { NavbarComponent } from '../shared/components/navbar/navbar.component';
import { HomeComponent } from '../features/home/home.component';
import { ShopComponent } from '../features/shop/shop.component';
import { LoginComponent } from '../features/auth/login/login.component';
import { RegisterComponent } from '../features/auth/register/register.component';
import { MainComponent } from '../layout/main/main.component';
import { AuthComponent } from '../layout/auth/auth.component';
import { NotFoundComponent } from '../features/not-found/not-found.component';
import { ProductDetailsComponent } from '../features/product-details/product-details.component';
import { ContactComponent } from '../features/contact/contact.component';
import { AboutComponent } from '../features/about/about.component';
export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: 'shop/:id',
        component: ProductDetailsComponent,
      },
      {
        path: 'shop',
        component: ShopComponent,
      },
      {
        path: 'contact',
        component: ContactComponent,
      },
      {
        path: 'about',
		component:AboutComponent
      },
    ],
  },
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'register',
        component: RegisterComponent,
      },
    ],
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
