import { Pais } from "../pais/pais";

import { Ciudad } from "../ciudad/ciudad";
import { Profesion } from "../profesion/profesion";
import { Mundo } from "@interfaces/ciudad/mundo";
export interface Usuario {

    id: number;

    //Datos Personales
    apellidos: string;
    // sapellido: string;
    nombres: string;
    // pnombre: string;
    dni?: string;

    //Datos de Direccion
    idestado: number;
    ciudad?: Mundo;
    direccion?: string;
    tfijo?: string;
    tmovil: string;

    //Datos de Cuenta
    foto?: string;
    correo: string;
    clave?: string;
    estatus: number;
    fregistro: string;
    lconexion?: string;
    salt?: string;

    //Datos de Profesion
    idprofesion: number;
    profesion: Profesion;
    soy: string;
}
