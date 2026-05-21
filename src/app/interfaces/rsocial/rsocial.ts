
export interface RSocial {
    id: number;
    nombre: string;
    icon: string;
    estatus: number;
}

export interface URSocial {
    id: number;
    nombre: string;
    estatus: number;
    icon: string;
    url: {
        idrsocial: number;
        idusuario: number;
        url: string;
        estatus: number;
    }
}
