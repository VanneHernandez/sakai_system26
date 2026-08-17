import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    Usuario,
    CrearUsuarioRequest,
    Rol
} from '../models/usuario.model';

@Injectable({
    providedIn: 'root'
})
export class UsuariosService {

    private readonly http = inject(HttpClient);

    private readonly apiUrl = '/api/usuarios';
    private readonly rolesUrl = '/api/roles';

    obtenerUsuarios(): Observable<Usuario[]> {
        return this.http.get<Usuario[]>(this.apiUrl);
    }

    obtenerUsuario(id: number): Observable<Usuario> {
        return this.http.get<Usuario>(
            `${this.apiUrl}/${id}`
        );
    }

    crearUsuario(
        request: CrearUsuarioRequest
    ): Observable<Usuario> {

        return this.http.post<Usuario>(
            this.apiUrl,
            request
        );
    }

    actualizarUsuario(
        id: number,
        request: CrearUsuarioRequest
    ): Observable<Usuario> {

        return this.http.put<Usuario>(
            `${this.apiUrl}/${id}`,
            request
        );
    }

    cambiarEstado(
        id: number,
        estado: boolean
    ): Observable<void> {

        return this.http.patch<void>(
            `${this.apiUrl}/${id}/estado`,
            { estado }
        );
    }

    eliminarUsuario(
        id: number
    ): Observable<void> {

        return this.http.delete<void>(
            `${this.apiUrl}/${id}`
        );
    }

    obtenerRoles(): Observable<Rol[]> {

        return this.http.get<Rol[]>(
            this.rolesUrl
        );
    }
}
