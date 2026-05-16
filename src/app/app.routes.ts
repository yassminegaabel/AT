import { Routes } from '@angular/router';

import { AccessoiresComponent } from './components/accessoires/accessoires';
import { MarquesComponent } from './components/marques/marques';
import { CategoriesComponent } from './components/categories/categories';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  { path: 'accessoires', component: AccessoiresComponent },
  { path: 'marques', component: MarquesComponent },
  { path: 'categories', component: CategoriesComponent }
];
