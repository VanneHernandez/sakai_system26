import { Routes } from '@angular/router';

import { AppLayout } from './app/layout/component/app.layout';

import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';

import { Usuarios } from './app/features/usuarios/usuarios';
import { Clientes } from './app/features/clientes/clientes';
import { Equipos } from './app/features/equipos/equipos';
import { OrdenesTrabajo } from './app/features/ordenes-trabajo/ordenes-trabajo';
import { Inventario } from './app/features/inventario/inventario';

export const appRoutes: Routes = [


    {
        path: '',
        component: AppLayout,
        children: [


            {
                path: '',
                component: Dashboard,
                title: 'Dashboard | Gestión de Taller'
            },


            {
                path: 'usuarios',
                component: Usuarios,
                title: 'Usuarios | Gestión de Taller'
            },

            {
                path: 'roles-permisos',
                component: Inventario,
                title: 'Roles y permisos | Gestión de Taller'
            },

            {
                path: 'clientes',
                component: Clientes,
                title: 'Clientes | Gestión de Taller'
            },

            {
                path: 'equipos',
                component: Equipos,
                title: 'Equipos | Gestión de Taller'
            },

            {
                path: 'ordenes-trabajo',
                component: OrdenesTrabajo,
                title: 'Órdenes de trabajo | Gestión de Taller'
            },

            {
                path: 'inventario',
                component: Inventario,
                title: 'Inventario | Gestión de Taller'
            },

            {
                path: 'inventario/consumibles',
                component: Inventario,
                title: 'Consumibles | Gestión de Taller'
            },

            {
                path: 'inventario/entradas',
                component: Inventario,
                title: 'Entradas de inventario | Gestión de Taller'
            },

            {
                path: 'inventario/salidas',
                component: Inventario,
                title: 'Salidas de inventario | Gestión de Taller'
            },

            {
                path: 'inventario/kardex',
                component: Inventario,
                title: 'Kardex | Gestión de Taller'
            },

            {
                path: 'uikit',
                loadChildren: () =>
                    import('./app/pages/uikit/uikit.routes')
            },

            {
                path: 'documentation',
                component: Documentation,
                title: 'Documentación'
            },

            {
                path: 'pages',
                loadChildren: () =>
                    import('./app/pages/pages.routes')
            }
        ]
    },

    {
        path: 'landing',
        component: Landing,
        title: 'Inicio'
    },

    {
        path: 'notfound',
        component: Notfound,
        title: 'Página no encontrada'
    },

    {
        path: 'auth',
        loadChildren: () =>
            import('./app/pages/auth/auth.routes')
    },

    {
        path: '**',
        redirectTo: '/notfound'
    }
];
