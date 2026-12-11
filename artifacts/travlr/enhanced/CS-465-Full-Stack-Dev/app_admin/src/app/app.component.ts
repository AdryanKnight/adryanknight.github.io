import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from './services/authentication.service';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,RouterOutlet,RouterLink],templateUrl:'./app.component.html'})
export class AppComponent{
  constructor(public auth:AuthenticationService,private router:Router){}
  logout():void{this.auth.logout();void this.router.navigate(['/login']);}
}
