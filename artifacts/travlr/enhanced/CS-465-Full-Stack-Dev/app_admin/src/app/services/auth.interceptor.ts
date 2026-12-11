import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthenticationService } from './authentication.service';

export const authInterceptor:HttpInterceptorFn=(req,next)=>{
  const auth=inject(AuthenticationService);
  const token=auth.getToken();
  if(token && req.url.startsWith('/api/')){
    req=req.clone({setHeaders:{Authorization:`Bearer ${token}`}});
  }
  return next(req);
};
