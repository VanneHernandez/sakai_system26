import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import {
    Usuario,
    CrearUsuarioRequest,
    Rol
} from '../models/usuario.model';

@Injectable({
    providedIn: 'root'
})
export class UsuariosMockService {

    private usuarios: Usuario[] = [
        {
            id: 1,
            nombreCompleto: 'Administrador del Sistema',
            dui: '00000000-0',
            correo: 'admin@taller.com',
            telefono: '7000-0000',
            codigoEmpleado: 'EMP-001',
            estado: true,
            rol: {
                id: 1,
                nombre: 'Administrador',
                descripcion: 'Acceso completo al sistema'
            }
        },
        {
            id: 2,
            nombreCompleto: 'María López',
            dui: '01234567-8',
            correo: 'maria.lopez@taller.com',
            telefono: '7111-2233',
            codigoEmpleado: 'EMP-002',
            estado: true,
            rol: {
                id: 2,
                nombre: 'Recepcionista',
                descripcion: 'Gestión de clientes y recepción'
            }
        },
        {
            id: 3,
            nombreCompleto: 'Carlos Martínez',
            dui: '12345678-9',
            correo: 'carlos.martinez@taller.com',
            telefono: '7222-3344',
            codigoEmpleado: 'EMP-003',
            estado: true,
            rol: {
                id: 3,
                nombre: 'Técnico',
                descripcion: 'Gestión de diagnósticos y reparaciones'
            }
        },
        {
            id: 4,
            nombreCompleto: 'Ana Hernández',
            dui: '23456789-0',
            correo: 'ana.hernandez@taller.com',
            telefono: '7333-4455',
            codigoEmpleado: 'EMP-004',
            estado: false,
            rol: {
                id: 3,
                nombre: 'Técnico',
                descripcion: 'Gestión de diagnósticos y reparaciones'
            }
        }
    ];

    private roles: Rol[] = [
        {
            id: 1,
            nombre: 'Administrador',
            descripcion: 'Acceso completo al sistema'
        },
        {
            id: 2,
            nombre: 'Recepcionista',
            descripcion: 'Gestión de clientes y recepción'
        },
        {
            id: 3,
            nombre: 'Técnico',
            descripcion: 'Gestión de diagnósticos y reparaciones'
        }
    ];

    obtenerUsuarios(): Observable<Usuario[]> {
        return of([...this.usuarios]);
    }

    obtenerUsuario(id: number): Observable<Usuario | undefined> {
        return of(
            this.usuarios.find(usuario => usuario.id === id)
        );
    }

    obtenerRoles(): Observable<Rol[]> {
        return of([...this.roles]);
    }

    crearUsuario(
        request: CrearUsuarioRequest
    ): Observable<Usuario> {

        const rol = this.roles.find(
            item => item.id === request.rolId
        );

        const nuevoUsuario: Usuario = {
            id: this.usuarios.length + 1,
            nombreCompleto: request.nombreCompleto,
            dui: request.dui,
            correo: request.correo,
            telefono: request.telefono,
            codigoEmpleado: request.codigoEmpleado,
            estado: request.estado,
            rol: rol ?? {
                id: request.rolId,
                nombre: 'Sin asignar'
            }
        };

        this.usuarios.push(nuevoUsuario);

        return of(nuevoUsuario);
    }

    actualizarUsuario(
        id: number,
        request: CrearUsuarioRequest
    ): Observable<Usuario | undefined> {

        const indice = this.usuarios.findIndex(
            usuario => usuario.id === id
        );

        if (indice === -1) {
            return of(undefined);
        }

        const rol = this.roles.find(
            item => item.id === request.rolId
        );

        const usuarioActualizado: Usuario = {
            id,
            nombreCompleto: request.nombreCompleto,
            dui: request.dui,
            correo: request.correo,
            telefono: request.telefono,
            codigoEmpleado: request.codigoEmpleado,
            estado: request.estado,
            rol: rol ?? {
                id: request.rolId,
                nombre: 'Sin asignar'
            }
        };

        this.usuarios[indice] = usuarioActualizado;

        return of(usuarioActualizado);
    }

    cambiarEstado(
        id: number,
        estado: boolean
    ): Observable<void> {

        const usuario = this.usuarios.find(
            item => item.id === id
        );

        if (usuario) {
            usuario.estado = estado;
        }

        return of(void 0);
    }

    eliminarUsuario(id: number): Observable<void> {

        this.usuarios = this.usuarios.filter(
            usuario => usuario.id !== id
        );

        return of(void 0);
    }
}
