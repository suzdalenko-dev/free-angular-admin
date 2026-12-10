import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'verify',
        loadComponent: () => import('./pages/auth/verify/verify.component').then(m => m.VerifyComponent)
    },
    // Dashboard
    {
        path: 'dashboard/settings',
        loadComponent: () => import('./pages/dashboard/settings/settings.component').then(m => m.SettingsComponent)
    },
    {
        path: 'dashboard/pdfs-deca',
        loadComponent: () => import('./pages/dashboard/pdfs-deca/pdfs-deca.component').then(m => m.PdfsDecaComponent )
    },
    {
        path: 'dashboard/create-new-pdf-deca',
        loadComponent: () => import('./pages/dashboard/create-new-pdf-deca/create-new-pdf-deca.component').then(m => m.CreateNewPdfDecaComponent)
    },
    // Cualquier ruta desconocida vuelve al inicio
    {
        path: '**',
        redirectTo: ''
    }
];

/*
ng generate component pages/auth/verify --standalone --skip-tests --type=component
ng generate service core/services/auth --skip-tests
*/