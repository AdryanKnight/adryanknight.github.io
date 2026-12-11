import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../../services/trip-data.service';
@Component({selector:'app-add-trip',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./add-trip.component.html'})
export class AddTripComponent implements OnInit{
 public addForm!:FormGroup; submitted=false; error='';
 constructor(private fb:FormBuilder,private service:TripDataService,private router:Router){}
 ngOnInit():void{this.addForm=this.fb.group({code:['',[Validators.required,Validators.maxLength(10)]],name:['',Validators.required],length:['',Validators.required],start:['',Validators.required],resort:['',Validators.required],perPerson:['',Validators.required],image:['',Validators.required],description:['',Validators.required]});}
 get f(){return this.addForm.controls;}
 onSubmit():void{this.submitted=true;if(this.addForm.invalid)return;this.service.addTrip(this.addForm.getRawValue()).subscribe({next:()=>void this.router.navigate(['/']),error:e=>this.error=e?.error?.message||'Unable to add trip.'});}
 cancel():void{void this.router.navigate(['/']);}
}
