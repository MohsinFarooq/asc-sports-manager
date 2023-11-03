import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Component, OnInit } from '@angular/core';
import { id_ID } from 'ng-zorro-antd/i18n';

@Injectable({
  providedIn: 'root',
})
export class StudentuserService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}
  getEvents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/event`);
  }
  getuser(): Observable<any> {
    const userEmail = localStorage.getItem('userEmail');

    return this.http.get(`${this.apiUrl}/student/${userEmail}`);
  }
  postUser(email: string, address: string, mobile: string): Observable<any> {
    const data = { email, address, mobile };
    return this.http.post(`${this.apiUrl}/student`, data);
  }
}
