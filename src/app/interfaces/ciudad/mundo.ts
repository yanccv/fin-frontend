import { Pais } from "../pais/pais";
import { Ciudad } from "./ciudad";

export interface Mundo {
    ciudades: Ciudad[];
    pais?: Pais;
}
