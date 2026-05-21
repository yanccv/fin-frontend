import { Categoria } from "./categoria";

export interface Subcategoria {
    id: number;
    subcategoria: string;
    idcategoria: number;
    estatus: boolean;
}
export interface SubcategoriaExtended extends Subcategoria {
  categoria: Categoria;
}
