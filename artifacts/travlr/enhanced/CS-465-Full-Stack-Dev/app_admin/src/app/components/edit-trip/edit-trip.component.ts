import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../../services/trip-data.service';
@Component({selector:'app-edit-trip',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./edit-trip.component.html'})
export class EditTripComponent implements OnInit{
 public editForm!:FormGroup; submitted=false; error=''; code='';
 constructor(private fb:FormBuilder,private service:TripDataService,private route:ActivatedRoute,private router:Router){}
 ngOnInit():void{this.code=this.route.snapshot.paramMap.get('code')||'';this.editForm=this.fb.group({code:[{value:this.code,disabled:true},Validators.required],name:['',Validators.required],length:['',Validators.required],start:['',Validators.required],resort:['',Validators.required],perPerson:['',Validators.required],image:['',Validators.required],description:['',Validators.required]});this.service.getTrip(this.code).subscribe({next:t=>this.editForm.patchValue({...t,start:t.start?.substring(0,10)}),error:e=>this.error=e?.error?.message||'Unable to load trip.'});}
 get f(){return this.editForm.controls;}
 onSubmit():void{this.submitted=true;if(this.editForm.invalid)return;const trip={...this.editForm.getRawValue(),code:this.code};this.service.updateTrip(trip).subscribe({next:()=>void this.router.navigate(['/']),error:e=>this.error=e?.error?.message||'Unable to update trip.'});}
 cancel():void{void this.router.navigate(['/']);}
}
