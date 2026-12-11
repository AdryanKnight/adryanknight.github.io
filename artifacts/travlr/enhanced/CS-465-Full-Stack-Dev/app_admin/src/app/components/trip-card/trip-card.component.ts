import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../../models/trip';
@Component({selector:'app-trip-card',standalone:true,templateUrl:'./trip-card.component.html'})
export class TripCardComponent{
 @Input({required:true}) trip!:Trip; @Output() deleted=new EventEmitter<string>();
 constructor(private router:Router){}
 imageUrl():string{return this.trip.image.startsWith('http')?this.trip.image:`/images/${this.trip.image}`;}
 editTrip():void{void this.router.navigate(['/edit-trip',this.trip.code]);}
 deleteTrip():void{if(confirm(`Delete ${this.trip.name}?`)){this.deleted.emit(this.trip.code);}}
}
