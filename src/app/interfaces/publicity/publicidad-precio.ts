import { PublicidadSeccion } from './publicidad-seccion';
import { PublicidadTipo } from './publicidad-tipo';
export interface PublicidadPrecio {
  id: number;
  dias: number;
  monto: number;
  tipo: PublicidadTipo;
  seccion: PublicidadSeccion;
  usuario: string
  estatus: number;
}

export interface PublicidadPrecioFormateado extends PublicidadPrecio {
  descripcion: string;
  maxfiles: number;
  maxweightmb: number;
  maxwidth: number;
  maxheight: number;
}
