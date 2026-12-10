import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'verify',
        loadComponent: () => import('./pages/auth/verify/verify').then(m => m.Verify)
    },
    // Dashboard
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard-layout/dashboard-layout').then(m => m.DashboardLayout),
        children: [
            {
                path: '',
                redirectTo: 'about-me',
                pathMatch: 'full'
            },
            {
                path: 'create-new-pdf-deca',
                loadComponent: () => import('./pages/dashboard/create-new-pdf-deca/create-new-pdf-deca').then(m => m.CreateNewPdfDeca)
            },
            {
                path: 'pdfs-deca',
                loadComponent: () => import('./pages/dashboard/pdfs-deca/pdfs-deca').then(m => m.PdfsDeca)
            },
            {
                path: 'settings',
                loadComponent: () => import('./pages/dashboard/settings/settings').then(m => m.Settings)
            },
            {
                path: 'about-me',
                loadComponent: () => import('./pages/dashboard/about-me/about-me').then(m => m.AboutMe)
            },
            
        ]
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