import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { MessageService } from 'primeng/api';

import {
    Usuario,
    Rol
} from './models/usuario.model';

import { UsuariosMockService } from './services/usuarios.mock.service';

@Component({
    selector: 'app-usuarios',
    standalone: true,

    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        SelectModule,
        TagModule,
        ToastModule,
        TooltipModule
    ],

    providers: [
        MessageService
    ],

    templateUrl: './usuarios.html',
    styleUrl: './usuarios.scss'
})
export class Usuarios implements OnInit {

    private readonly usuariosService = inject(UsuariosMockService);

    private readonly messageService = inject(MessageService);

    usuarios: Usuario[] = [];

    roles: Rol[] = [];

    loading = false;

    filtroEstado: boolean | null = null;

    filtroRol: number | null = null;

    ngOnInit(): void {

        this.cargarUsuarios();

        this.cargarRoles();
    }

    cargarUsuarios(): void {

        this.loading = true;

        this.usuariosService
            .obtenerUsuarios()
            .subscribe({
                next: (usuarios) => {

                    this.usuarios = usuarios;

                    this.loading = false;
                },

                error: () => {

                    this.loading = false;

                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'No fue posible cargar los usuarios.'
                    });
                }
            });
    }

    cargarRoles(): void {

        this.usuariosService
            .obtenerRoles()
            .subscribe({
                next: (roles) => {

                    this.roles = roles;
                }
            });
    }

    nuevoUsuario(): void {

        this.messageService.add({
            severity: 'info',
            summary: 'Nuevo usuario',
            detail: 'El formulario de usuario lo construiremos en el siguiente paso.'
        });
    }

    editarUsuario(usuario: Usuario): void {

        this.messageService.add({
            severity: 'info',
            summary: 'Editar usuario',
            detail: `Editando a ${usuario.nombreCompleto}.`
        });
    }

    cambiarEstado(usuario: Usuario): void {

        const nuevoEstado = !usuario.estado;

        this.usuariosService
            .cambiarEstado(usuario.id, nuevoEstado)
            .subscribe({
                next: () => {

                    usuario.estado = nuevoEstado;

                    this.messageService.add({
                        severity: 'success',
                        summary: 'Estado actualizado',
                        detail: nuevoEstado
                            ? 'Usuario activado correctamente.'
                            : 'Usuario desactivado correctamente.'
                    });
                }
            });
    }

    eliminarUsuario(usuario: Usuario): void {

        this.usuariosService
            .eliminarUsuario(usuario.id)
            .subscribe({
                next: () => {

                    this.usuarios =
                        this.usuarios.filter(
                            item => item.id !== usuario.id
                        );

                    this.messageService.add({
                        severity: 'success',
                        summary: 'Usuario eliminado',
                        detail: 'El usuario fue eliminado correctamente.'
                    });
                }
            });
    }
}
