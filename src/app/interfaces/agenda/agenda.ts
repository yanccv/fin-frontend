export interface Hora {
    hora: string;
    check?: boolean;
    ocupado?: boolean;
}
export interface Day {
    id?: number;
    fecha: Date;
    horas: Hora[];
}

export interface Agenda {
    idusuario: number;
    fechas: Day[];
}


