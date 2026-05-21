import { Day } from "@interfaces/agenda/agenda";
import { URSocial } from "@interfaces/rsocial/rsocial";

export interface Asesor {
    id: number;
    apellidos: string;
    nombres: string;
    correo?: string;
    foto?: string;
    profesion: string;
    rsociales: URSocial[];
}

export interface AsesorAgenda {
  id: number;
  apellidos: string;
  nombres: string;
  agenda: Day[];
}
