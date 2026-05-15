import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  [x: string]: any;

  private url = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  // GET
  getAccessoires() {
    return this.http.get(`${this.url}/accessoires`);
  }

  // POST
  addAccessoire(data: any) {
    return this.http.post(`${this.url}/accessoires`, data);
  }

  // DELETE
  deleteAccessoire(id: number) {
    return this.http.delete(`${this.url}/accessoires/${id}`);
  }

  // UPDATE
  updateAccessoire(id: number, data: any) {
    return this.http.put(`${this.url}/accessoires/${id}`, data);
  }
}