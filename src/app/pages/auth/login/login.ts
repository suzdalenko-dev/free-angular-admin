import { Component, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
   private auth = inject(Auth);

  clickContinue(email: string): void {
    if(email && email.includes('@') && email.includes('.')) {
      this.auth.requestLogin(email).subscribe({
        next: (response: any) => {
          console.log('Login request successful:', response);

        },
        error: (error: any) => {
          alert('Error en el inicio de sesión: \n'+ error.message);

        }
      });
    } else {
      alert('Por favor, ingrese un correo electrónico válido.');
    }
  }

}