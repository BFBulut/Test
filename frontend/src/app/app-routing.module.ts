import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsComponent } from './pages/products/products.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ApplicationComponent } from './pages/application/application.component';

const routes: Routes = [
  { path: '', redirectTo: '/anasayfa', pathMatch: 'full' },
  { path: 'anasayfa', component: HomeComponent },
  { path: 'hakkimizda', component: AboutComponent },
  { path: 'urunlerimiz', component: ProductsComponent },
  { path: 'hizmetlerimiz', component: ServicesComponent },
  { path: 'iletisim', component: ContactComponent },
  { path: 'basvuru', component: ApplicationComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
