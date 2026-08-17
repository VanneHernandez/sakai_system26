export type TipoCliente = 'NATURAL' | 'JURIDICA';

export interface Cliente {
    id: number;
    tipoCliente: TipoCliente;
    nombre: string;
    razonSocial?: string;
    nrc?: string;
    nit?: string;
    dui?: string;
    telefono: string;
    correo: string;
    direccion: string;
    estado: boolean;
}

export interface CrearClienteRequest {
    tipoCliente: TipoCliente;
    nombre: string;
    razonSocial?: string;
    nrc?: string;
    nit?: string;
    dui?: string;
    telefono: string;
    correo: string;
    direccion: string;
    estado: boolean;
}
