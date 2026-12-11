import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';

@Component({selector:'app-login',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./login.component.html'})
export class LoginComponent{
  submitted=false; error='';
  loginForm=this.fb.group({email:['',[Validators.required,Validators.email]],password:['',Validators.required]});
  constructor(private fb:FormBuilder,private auth:AuthenticationService,private router:Router){}
  get f(){return this.loginForm.controls;}
  onSubmit():void{
    this.submitted=true; this.error=''; if(this.loginForm.invalid)return;
    this.auth.login({email:this.f.email.value||'',password:this.f.password.value||''}).subscribe({
      next:()=>void this.router.navigate(['/']),
      error:e=>this.error=e?.error?.message||'Login failed.'
    });
  }
}
