export interface Usuario {
    id: number;
    nombreCompleto: string;
    dui: string;
    correo: string;
    telefono: string;
    codigoEmpleado: string;
    estado: boolean;
    rol: Rol;
}

export interface Rol {
    id: number;
    nombre: string;
    descripcion?: string;
}

export interface CrearUsuarioRequest {
    nombreCompleto: string;
    dui: string;
    correo: string;
    telefono: string;
    codigoEmpleado: string;
    estado: boolean;
    rolId: number;
}
