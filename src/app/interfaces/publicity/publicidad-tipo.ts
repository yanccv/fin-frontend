import { Servicio } from "@interfaces/servicio/servicio";

export interface PublicidadTipo {
  id: number;
  tpublicidad: string;
  maxfiles: number;
  maxwidth: number;
  maxweightmb: number;
  maxheight: number;
  servicio: Servicio
  estatus: number;
}
