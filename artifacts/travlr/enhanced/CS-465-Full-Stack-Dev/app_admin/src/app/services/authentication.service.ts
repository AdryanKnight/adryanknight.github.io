import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserCredentials } from '../models/user';

interface AuthResponse { token: string; }

@Injectable({providedIn:'root'})
export class AuthenticationService {
  private readonly tokenKey='travlr-token';
  constructor(private http:HttpClient){}
  login(credentials:UserCredentials):Observable<AuthResponse>{
    return this.http.post<AuthResponse>('/api/login',credentials).pipe(tap(r=>this.saveToken(r.token)));
  }
  register(credentials:UserCredentials):Observable<AuthResponse>{
    return this.http.post<AuthResponse>('/api/register',credentials).pipe(tap(r=>this.saveToken(r.token)));
  }
  logout():void{localStorage.removeItem(this.tokenKey);}
  getToken():string{return localStorage.getItem(this.tokenKey)||'';}
  isLoggedIn():boolean{
    const token=this.getToken(); if(!token)return false;
    try{const payload=JSON.parse(atob(token.split('.')[1]));return typeof payload.exp==='number'&&payload.exp>Date.now()/1000;}
    catch{return false;}
  }
}
