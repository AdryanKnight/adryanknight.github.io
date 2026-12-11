import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card.component';
@Component({selector:'app-trip-listing',standalone:true,imports:[CommonModule,TripCardComponent],templateUrl:'./trip-listing.component.html'})
export class TripListingComponent implements OnInit{
  trips:Trip[]=[]; error=''; loading=true;
  constructor(private service:TripDataService,private router:Router){}
  ngOnInit():void{this.load();}
  load():void{this.loading=true;this.service.getTrips().subscribe({next:t=>{this.trips=t;this.loading=false;},error:e=>{this.error=e?.error?.message||'Unable to load trips.';this.loading=false;}});}
  addTrip():void{void this.router.navigate(['/add-trip']);}
  remove(code:string):void{this.service.deleteTrip(code).subscribe({next:()=>this.load(),error:e=>this.error=e?.error?.message||'Unable to delete trip.'});}
}
