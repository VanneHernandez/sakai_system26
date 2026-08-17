import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `
        <ul class="layout-menu">
            @for (item of model; track item.label) {
                @if (!item.separator) {
                    <li
                        app-menuitem
                        [item]="item"
                        [root]="true">
                    </li>
                } @else {
                    <li class="menu-separator"></li>
                }
            }
        </ul>
    `
})
export class AppMenu {

    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [

            // =====================================================
            // INICIO
            // =====================================================
            {
                label: 'Inicio',
                items: [
                    {
                        label: 'Dashboard',
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/']
                    }
                ]
            },

            // =====================================================
            // ADMINISTRACIÓN
            // =====================================================
            {
                label: 'Administración',
                icon: 'pi pi-fw pi-shield',
                items: [
                    {
                        label: 'Usuarios',
                        icon: 'pi pi-fw pi-users',
                        routerLink: ['/usuarios']
                    },
                    {
                        label: 'Roles y permisos',
                        icon: 'pi pi-fw pi-lock',
                        routerLink: ['/roles-permisos']
                    }
                ]
            },

            // =====================================================
            // OPERACIONES
            // =====================================================
            {
                label: 'Operaciones',
                icon: 'pi pi-fw pi-cog',
                items: [
                    {
                        label: 'Clientes',
                        icon: 'pi pi-fw pi-users',
                        routerLink: ['/clientes']
                    },
                    {
                        label: 'Equipos',
                        icon: 'pi pi-fw pi-desktop',
                        routerLink: ['/equipos']
                    },
                    {
                        label: 'Órdenes de trabajo',
                        icon: 'pi pi-fw pi-wrench',
                        routerLink: ['/ordenes-trabajo']
                    }
                ]
            },

            // =====================================================
            // INVENTARIO
            // =====================================================
            {
                label: 'Inventario',
                icon: 'pi pi-fw pi-box',
                items: [
                    {
                        label: 'Consumibles',
                        icon: 'pi pi-fw pi-tags',
                        routerLink: ['/inventario/consumibles']
                    },
                    {
                        label: 'Entradas',
                        icon: 'pi pi-fw pi-arrow-down',
                        routerLink: ['/inventario/entradas']
                    },
                    {
                        label: 'Salidas',
                        icon: 'pi pi-fw pi-arrow-up',
                        routerLink: ['/inventario/salidas']
                    },
                    {
                        label: 'Kardex',
                        icon: 'pi pi-fw pi-list',
                        routerLink: ['/inventario/kardex']
                    }
                ]
            }
        ];
    }
}
