import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Environment } from './environment';

@Injectable({ providedIn: 'root' })

export class Auth {
    private http = inject(HttpClient);
}
