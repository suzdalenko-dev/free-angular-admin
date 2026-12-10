import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn: 'root'})

export class Auth {
  private http   = inject(HttpClient);
  private apiUrl = window.location.origin.includes('localhost') ? 'http://localhost:5006/api/' : 'https://deca.runasp.net/api/';

  requestLogin(email: string): void {
    console.log(this.apiUrl);

    this.http.get<any>(`${this.apiUrl}login?email=${email}`).subscribe({

        next: (response) => {
            if (response && response.info && response.info.id > 0) {
                window.localStorage.setItem('userId', response.info.id.toString());
                window.localStorage.setItem('userEmail', response.info.email);
                window.localStorage.setItem('userName', response.info.name);
                window.localStorage.setItem('userToken', response.info.token);
                alert('Login correcto: ' + response.info.email);
                return response.info;
            } else {
                console.error('Respuesta inesperada del servidor:', response);
                alert('Error en el inicio de sesión: Respuesta inesperada del servidor.');
                return null;
            }
        },
            error: (error: any) => {
            console.error('Error:', error);
            alert('Error en el inicio de sesión: ' + error.message);
            return null;
        }
    });
  }
}
