import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  clickContinue(email: string): void {
    if(email && email.includes('@') && email.includes('.')) {
      alert(email);
    } else {
      alert('Por favor, ingrese un correo electrónico válido.');
    }
  }

}