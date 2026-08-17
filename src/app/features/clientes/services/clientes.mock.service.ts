import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import {
    Cliente,
    CrearClienteRequest
} from '../models/cliente.model';

@Injectable({
    providedIn: 'root'
})
export class ClientesMockService {

    private clientes: Cliente[] = [
        {
            id: 1,
            tipoCliente: 'NATURAL',
            nombre: 'Juan Pérez',
            dui: '01234567-8',
            nit: '0614-120580-101-5',
            telefono: '7000-1000',
            correo: 'juan.perez@gmail.com',
            direccion: 'San Salvador',
            estado: true
        },
        {
            id: 2,
            tipoCliente: 'NATURAL',
            nombre: 'María López',
            dui: '12345678-9',
            telefono: '7000-2000',
            correo: 'maria.lopez@gmail.com',
            direccion: 'Santa Tecla',
            estado: true
        },
        {
            id: 3,
            tipoCliente: 'JURIDICA',
            nombre: 'Tecnología y Servicios S.A. de C.V.',
            razonSocial: 'Tecnología y Servicios S.A. de C.V.',
            nrc: '245678-9',
            nit: '0614-150620-102-3',
            telefono: '2200-3000',
            correo: 'contacto@tecnoservicios.com',
            direccion: 'Antiguo Cuscatlán',
            estado: true
        },
        {
            id: 4,
            tipoCliente: 'JURIDICA',
            nombre: 'Comercial El Salvador S.A. de C.V.',
            razonSocial: 'Comercial El Salvador S.A. de C.V.',
            nrc: '356789-0',
            nit: '0614-220720-103-4',
            telefono: '2200-4000',
            correo: 'info@comercialelsalvador.com',
            direccion: 'San Salvador',
            estado: false
        }
    ];

    obtenerClientes(): Observable<Cliente[]> {

        return of([...this.clientes]);
    }

    obtenerCliente(
        id: number
    ): Observable<Cliente | undefined> {

        return of(
            this.clientes.find(
                cliente => cliente.id === id
            )
        );
    }

    crearCliente(
        request: CrearClienteRequest
    ): Observable<Cliente> {

        const nuevoCliente: Cliente = {
            id: this.generarId(),
            tipoCliente: request.tipoCliente,
            nombre: request.nombre,
            razonSocial: request.razonSocial,
            nrc: request.nrc,
            nit: request.nit,
            dui: request.dui,
            telefono: request.telefono,
            correo: request.correo,
            direccion: request.direccion,
            estado: request.estado
        };

        this.clientes.push(nuevoCliente);

        return of(nuevoCliente);
    }

    actualizarCliente(
        id: number,
        request: CrearClienteRequest
    ): Observable<Cliente | undefined> {

        const indice = this.clientes.findIndex(
            cliente => cliente.id === id
        );

        if (indice === -1) {
            return of(undefined);
        }

        const clienteActualizado: Cliente = {
            id,
            tipoCliente: request.tipoCliente,
            nombre: request.nombre,
            razonSocial: request.razonSocial,
            nrc: request.nrc,
            nit: request.nit,
            dui: request.dui,
            telefono: request.telefono,
            correo: request.correo,
            direccion: request.direccion,
            estado: request.estado
        };

        this.clientes[indice] = clienteActualizado;

        return of(clienteActualizado);
    }

    cambiarEstado(
        id: number,
        estado: boolean
    ): Observable<void> {

        const cliente = this.clientes.find(
            item => item.id === id
        );

        if (cliente) {
            cliente.estado = estado;
        }

        return of(void 0);
    }

    obtenerHistorial(
        id: number
    ): Observable<any[]> {

        const cliente = this.clientes.find(
            item => item.id === id
        );

        if (!cliente) {
            return of([]);
        }

        return of([
            {
                fecha: '2026-08-10',
                tipo: 'EQUIPO',
                descripcion: 'Laptop Dell Latitude ingresada',
                estado: 'Recibido'
            },
            {
                fecha: '2026-08-11',
                tipo: 'DIAGNOSTICO',
                descripcion: 'Diagnóstico técnico realizado',
                estado: 'Completado'
            }
        ]);
    }

    private generarId(): number {

        if (this.clientes.length === 0) {
            return 1;
        }

        return Math.max(
            ...this.clientes.map(
                cliente => cliente.id
            )
        ) + 1;
    }
}
