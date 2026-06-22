import { AgregadoBebida } from "./AgregadoBebida";
export class AgregadoLeche extends AgregadoBebida {
    obtenerCosto(): number {
        return this.bebida.obtenerCosto() + 0.8;
    }
    obtenerDescripcion(): string {
        return this.bebida.obtenerDescripcion() + " Leche,";
    }
}