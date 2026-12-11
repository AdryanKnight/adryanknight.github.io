import { Routes } from '@angular/router';
import { TripListingComponent } from './components/trip-listing/trip-listing.component';
import { AddTripComponent } from './components/add-trip/add-trip.component';
import { EditTripComponent } from './components/edit-trip/edit-trip.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './services/auth.guard';

export const routes:Routes=[
  {path:'login',component:LoginComponent},
  {path:'',component:TripListingComponent,canActivate:[authGuard]},
  {path:'add-trip',component:AddTripComponent,canActivate:[authGuard]},
  {path:'edit-trip/:code',component:EditTripComponent,canActivate:[authGuard]},
  {path:'**',redirectTo:''}
];
