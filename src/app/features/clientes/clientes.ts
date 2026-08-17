import { Component, OnInit, inject } from '@angular/core';
import {
    FormBuilder,
    FormGroup,
    Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DialogModule } from 'primeng/dialog';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { MessageService } from 'primeng/api';

import {
    Cliente,
    TipoCliente
} from './models/cliente.model';

import { ClientesMockService } from './services/clientes.mock.service';

@Component({
    selector: 'app-clientes',
    standalone: true,

    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        DialogModule,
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

    templateUrl: './clientes.html',
    styleUrl: './clientes.scss'
})
export class Clientes implements OnInit {

    // SERVICIOS
    private readonly fb = inject(FormBuilder);

    private readonly clientesService =
        inject(ClientesMockService);

    private readonly messageService =
        inject(MessageService);

    // VARIABLES
    clientes: Cliente[] = [];

    loading = false;

    filtroEstado: boolean | null = null;

    filtroTipo: TipoCliente | null = null;

    clienteForm!: FormGroup;

    mostrarFormulario = false;

    modoEdicion = false;

    clienteSeleccionado: Cliente | null = null;

    // INICIALIZACIÓN
    ngOnInit(): void {

        this.inicializarFormulario();

        this.configurarValidacionesPorTipo();

        this.cargarClientes();

    }

    // CREAR FORMULARIO
    private inicializarFormulario(): void {

        this.clienteForm = this.fb.group({

            tipoCliente: [
                'NATURAL',
                Validators.required
            ],

            nombre: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3),
                    Validators.maxLength(150)
                ]
            ],

            razonSocial: [
                '',
                [
                    Validators.maxLength(200)
                ]
            ],

            dui: [
                '',
                [
                    Validators.pattern(/^\d{8}-\d$/)
                ]
            ],

            nit: [
                '',
                [
                    Validators.pattern(/^\d{4}-\d{6}-\d{3}-\d$/)
                ]
            ],

            nrc: [
                '',
                [
                    Validators.pattern(/^\d{1,8}$/)
                ]
            ],

            telefono: [
                '',
                [
                    Validators.required,
                    Validators.pattern(/^\d{4}-\d{4}$/)
                ]
            ],

            correo: [
                '',
                [
                    Validators.required,
                    Validators.email,
                    Validators.maxLength(150)
                ]
            ],

            direccion: [
                '',
                [
                    Validators.required,
                    Validators.minLength(5),
                    Validators.maxLength(250)
                ]
            ],

            estado: [
                true,
                Validators.required
            ]

        });

    }


    // VALIDACIONES SEGÚN TIPO DE CLIENTE
    private configurarValidacionesPorTipo(): void {

        const tipoCliente =
            this.clienteForm.get('tipoCliente');

        const nombre =
            this.clienteForm.get('nombre');

        const razonSocial =
            this.clienteForm.get('razonSocial');

        const nrc =
            this.clienteForm.get('nrc');


        tipoCliente?.valueChanges.subscribe(
            (tipo: TipoCliente) => {


                // PERSONA NATURAL
                if (tipo === 'NATURAL') {

                    nombre?.setValidators([
                        Validators.required,
                        Validators.minLength(3),
                        Validators.maxLength(150)
                    ]);

                    razonSocial?.clearValidators();

                    nrc?.clearValidators();

                }

                // PERSONA JURÍDICA
                if (tipo === 'JURIDICA') {

                    nombre?.setValidators([
                        Validators.required,
                        Validators.minLength(3),
                        Validators.maxLength(200)
                    ]);

                    razonSocial?.setValidators([
                        Validators.required,
                        Validators.minLength(3),
                        Validators.maxLength(200)
                    ]);

                    nrc?.setValidators([
                        Validators.required,
                        Validators.pattern(/^\d{1,8}$/)
                    ]);

                }


                nombre?.updateValueAndValidity();

                razonSocial?.updateValueAndValidity();

                nrc?.updateValueAndValidity();

            }
        );

    }

    // CARGAR CLIENTES
    cargarClientes(): void {

        this.loading = true;

        this.clientesService
            .obtenerClientes()
            .subscribe({

                next: (clientes) => {

                    this.clientes = clientes;

                    this.loading = false;

                },

                error: () => {

                    this.loading = false;

                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail:
                            'No fue posible cargar los clientes.'
                    });

                }

            });

    }

    // NUEVO CLIENTE
    nuevoCliente(): void {

        this.modoEdicion = false;

        this.clienteSeleccionado = null;

        this.clienteForm.reset({

            tipoCliente: 'NATURAL',

            nombre: '',

            razonSocial: '',

            dui: '',

            nit: '',

            nrc: '',

            telefono: '',

            correo: '',

            direccion: '',

            estado: true

        });

        this.mostrarFormulario = true;

    }

    // EDITAR CLIENTE
    editarCliente(cliente: Cliente): void {

        this.modoEdicion = true;

        this.clienteSeleccionado = cliente;

        this.clienteForm.patchValue({

            tipoCliente: cliente.tipoCliente,

            nombre: cliente.nombre,

            razonSocial: cliente.razonSocial ?? '',

            dui: cliente.dui ?? '',

            nit: cliente.nit ?? '',

            nrc: cliente.nrc ?? '',

            telefono: cliente.telefono,

            correo: cliente.correo,

            direccion: cliente.direccion,

            estado: cliente.estado

        });

        this.mostrarFormulario = true;

    }


    // GUARDAR CLIENTE
    guardarCliente(): void {

        if (this.clienteForm.invalid) {

            this.clienteForm.markAllAsTouched();

            this.messageService.add({
                severity: 'warn',
                summary: 'Formulario incompleto',
                detail:
                    'Complete correctamente los campos obligatorios.'
            });

            return;
        }

        const request = this.clienteForm.value;

        // ACTUALIZAR CLIENTE
        if (
            this.modoEdicion &&
            this.clienteSeleccionado
        ) {

            this.clientesService
                .actualizarCliente(
                    this.clienteSeleccionado.id,
                    request
                )
                .subscribe({

                    next: (cliente) => {

                        if (!cliente) {
                            return;
                        }

                        const indice =
                            this.clientes.findIndex(
                                item =>
                                    item.id === cliente.id
                            );

                        if (indice !== -1) {

                            this.clientes[indice] =
                                cliente;

                            this.clientes = [
                                ...this.clientes
                            ];

                        }

                        this.mostrarFormulario = false;

                        this.messageService.add({
                            severity: 'success',
                            summary: 'Cliente actualizado',
                            detail:
                                'El cliente fue actualizado correctamente.'
                        });

                    }

                });

            return;
        }

        // CREAR CLIENTE
        this.clientesService
            .crearCliente(request)
            .subscribe({

                next: (cliente) => {

                    this.clientes = [
                        ...this.clientes,
                        cliente
                    ];

                    this.mostrarFormulario = false;

                    this.messageService.add({
                        severity: 'success',
                        summary: 'Cliente creado',
                        detail:
                            'El cliente fue registrado correctamente.'
                    });

                }

            });

    }

    // CAMBIAR ESTADO
    cambiarEstado(cliente: Cliente): void {

        const nuevoEstado = !cliente.estado;

        this.clientesService
            .cambiarEstado(
                cliente.id,
                nuevoEstado
            )
            .subscribe({

                next: () => {

                    cliente.estado = nuevoEstado;

                    this.messageService.add({
                        severity: 'success',
                        summary: 'Estado actualizado',
                        detail: nuevoEstado
                            ? 'Cliente activado correctamente.'
                            : 'Cliente desactivado correctamente.'
                    });

                }

            });

    }

    // HISTORIAL
    verHistorial(cliente: Cliente): void {

        this.messageService.add({
            severity: 'info',
            summary: 'Historial del cliente',
            detail:
                `Consultando historial de ${cliente.nombre}.`
        });

    }

}
