import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(
    private http:HttpClient
  ){}
   getDashboard() {
    return this.http.get('https://jsonplaceholder.typicode.com/todos')
   }
}
