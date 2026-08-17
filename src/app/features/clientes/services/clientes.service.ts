import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    Cliente,
    CrearClienteRequest
} from '../models/cliente.model';

@Injectable({
    providedIn: 'root'
})
export class ClientesService {

    private readonly http = inject(HttpClient);

    private readonly apiUrl = '/api/clientes';

    /**
     * Obtener todos los clientes
     */
    obtenerClientes(): Observable<Cliente[]> {
        return this.http.get<Cliente[]>(
            this.apiUrl
        );
    }

    /**
     * Obtener un cliente por ID
     */
    obtenerCliente(id: number): Observable<Cliente> {
        return this.http.get<Cliente>(
            `${this.apiUrl}/${id}`
        );
    }

    /**
     //Crear un nuevo cliente
     */
    crearCliente(
        request: CrearClienteRequest
    ): Observable<Cliente> {

        return this.http.post<Cliente>(
            this.apiUrl,
            request
        );
    }

    /**
     * Actualizar información del cliente
     */
    actualizarCliente(
        id: number,
        request: CrearClienteRequest
    ): Observable<Cliente> {

        return this.http.put<Cliente>(
            `${this.apiUrl}/${id}`,
            request
        );
    }

    /**
     * Baja lógica / cambio de estado
     */
    cambiarEstado(
        id: number,
        estado: boolean
    ): Observable<void> {

        return this.http.patch<void>(
            `${this.apiUrl}/${id}/estado`,
            { estado }
        );
    }

    /**
     * Historial del cliente
     */
    obtenerHistorial(
        id: number
    ): Observable<any[]> {

        return this.http.get<any[]>(
            `${this.apiUrl}/${id}/historial`
        );
    }
}
