
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({providedIn: 'root'})

export class Auth {
  private http   = inject(HttpClient);
  private apiUrl = window.location.origin.includes('localhost') ? 'http://localhost:5006' : 'https://deca.runasp.net/api/';

  requestLogin(email: string): Observable<any> {
    console.log(this.apiUrl);

    return this.http.get<any>(`${this.apiUrl}/login?email=${email}`);

  }
}
