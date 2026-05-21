import { PublicidadPrecio, PublicidadPrecioFormateado } from "./publicidad-precio";
import { Subcategoria } from "../categoria/subcategoria";
import { Usuario } from "../usuario/usuario";

export interface Publicidad {
    id: number;
    titulo: string;
    subtitulo: string;
    info: string;
    imagen: string;
    link: string;
    contacto: string;
    fregistro: string;
    factivo: string;
    dias: number;
    estatus: number;
    idsubcategoria: Subcategoria;
    idppublicidad: PublicidadPrecioFormateado;
    idusuario: Usuario;
    typePublicity?: string;
}
