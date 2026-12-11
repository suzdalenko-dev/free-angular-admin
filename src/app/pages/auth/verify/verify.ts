import { Component, OnInit, signal } from '@angular/core';
import { Environment } from '../../../core/services/environment';

@Component({
  imports: [],
  selector: 'app-verify',
  styleUrl: './verify.css',
  templateUrl: './verify.html',
})
export class Verify implements OnInit {
  token = signal('');
  message = signal('Procesando acceso..');
  estado = signal('Iniciando')

  ngOnInit(): void {
    const fragment = window.location.hash.substring(1);
    const params = new URLSearchParams(fragment);
    const token = params.get('token') || '';
    this.token.set(token);

    if (!token) {
      this.estado.set('error');
      this.message.set('No se ha recibido ningún token.');
      return;
    }

    this.message.set('Iniciando servicio de login...');
    fetch(`${Environment.apiUrl}put_token_get_jwt?token=${token}`).then((r: any) => r.json()).then((r: any) => {
      if (r && r.user && r.user.id > 0 && r.user.email && r.user.jwt) {
        console.log(r.user)
        this.message.set('Sesion iniciada');
        window.localStorage.setItem('userId', r.user.id);
        window.localStorage.setItem('userEmail', r.user.email);
        window.localStorage.setItem('jwt', r.user.jwt);
        window.location.href = '/dashboard';
      } else {
        this.message.set('Error al recibir jwt token');
        alert('Error en el inicio de sesión: Respuesta inesperada del servidor.');
      }
    }).catch(e => {
      this.message.set('Error http request');
      alert('Error: ' + e);
    });
  }


}
