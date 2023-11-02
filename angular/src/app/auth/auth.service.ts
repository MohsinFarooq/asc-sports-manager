import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface LoginResponse {
  id: string;
  accessToken: string;
  refreshToken: string;
  email: string;
}

export interface SignupRequestBody {
  email: string;
  password: string;
  cusReg: string;
  rollNumber: string;
  course: string;
  dob: string;
  batch: number;
  fullName: string;
  parentage: string;
  Gender: string;
  mobileNumber: string;
  address: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  baseUrl = environment.backendUrl;

  constructor(private http: HttpClient) {}

  login(body: { email: string; password: string }) {
    return this.http.post<LoginResponse>(`${this.baseUrl}/auth`, body).pipe(
      tap((response: LoginResponse) => {
        
        localStorage.setItem('userEmail', body.email);
      })
    );;
  }

  signup(body: SignupRequestBody) {
    return this.http.post(`${this.baseUrl}/auth/signup`, body);
  }

  logout(body: { id: string }) {
    return this.http.post(`${this.baseUrl}/auth/logout`, body, {
      headers: {
        authorization: 'Bearer' + localStorage.getItem('accessToken'),
      },
    });
  }
  
  isAuthenticated(body: { id: string }, accessToken: string) {
    return this.http.post<boolean>(`${this.baseUrl}/auth/authenticated`, body, {
      headers: { authorization: 'Bearer ' + accessToken },
    });
  }

  checkEmailUnique(body: { email: string }) {
    return this.http.post<boolean>(`${this.baseUrl}/auth/check-email`, body);
  }
  
}
