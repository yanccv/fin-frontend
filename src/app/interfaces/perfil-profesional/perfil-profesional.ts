import {Agenda, Day} from "@interfaces/agenda/agenda";
import {Profesion} from "../profesion/profesion";
import { Aasesoria } from "@interfaces/aasesoria/aasesoria";
import { URSocial } from "@interfaces/rsocial/rsocial";

export interface Formacion {
    id: number;
    iniperiodo: string;
    finperiodo: string;
    institucion: string;
    titulo: string;
    orden: number;
    tipo: string;
    idusuario: number;
    estatus: number;
}


export interface ExperienciaLaboral {
    id: number;
    imagen: string;
    iniperiodo: string;
    finperiodo: string;
    empresa: string;
    ubicacion: string;
    experiencia: string;
    orden: number;
    idusuario: number;
    estatus: number;
}

export interface PerfilProfesional {
    id: number;
    nombres: string;
    apellidos: string;
    tmovil: string;
    tfijo: string;
    idprofesion: Profesion;
    correo: string;
    soy: string;
    rss: URSocial[];
    foto: string;
    formacion: Formacion[];
    experiencia: ExperienciaLaboral[];
    agenda?: Agenda;
    openAgenda: Day[];
    area: Aasesoria[];
}
