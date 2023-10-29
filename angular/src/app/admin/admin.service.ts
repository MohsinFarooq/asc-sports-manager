import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Item } from './models';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  baseUrl = environment.backendUrl;

  getUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin`);
  }

  createUser(userName: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin`, {
      userName,
      password,
    });
  }

  deleteUser(userName: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin`, {
      body: { userName },
    });
  }

  userLogin(userName: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/login`, {
      userName,
      password,
    });
  }

  isAuthenticated(adminId: string, adminToken: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/admin/authenticated`,
      {
        adminId,
      },
      {
        headers: { authorization: 'Bearer ' + adminToken },
      },
    );
  }

  isAdmin(adminId: string, adminToken: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/admin/is-admin`,
      {
        adminId,
      },
      {
        headers: { authorization: 'Bearer ' + adminToken },
      },
    );
  }

  getStudents(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student`);
  }

  deleteStudent(email: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/student`, {
      body: { email },
    });
  }

  getRequests(): Observable<any> {
    return this.http.get(`${this.baseUrl}/student/requests`);
  }

  handleRequests(email: string, approve: boolean): Observable<any> {
    return this.http.post(`${this.baseUrl}/student`, {
      email,
      approve,
    });
  }

  getInventory(): Observable<any> {
    return this.http.get(`${this.baseUrl}/inventory`);
  }

  addItem(
    item: string,
    game: string,
    quantity: number,
    price?: number,
  ): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventory`, {
      item,
      game,
      quantity,
      price,
    });
  }

  deleteItem(item: string, game: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/inventory`, {
      body: { item, game },
    });
  }

  updateItem(dto: Item): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventory`, dto);
  }

  getExpenses(year: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/expense`, {
      params: { year },
    });
  }

  getExpensesByMonth(month: string, year: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/expense/expenses`, {
      params: { year, month },
    });
  }

  constructor(private http: HttpClient) {}
}
