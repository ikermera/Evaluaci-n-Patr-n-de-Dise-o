import { AgregadoBebida } from "./AgregadoBebida";
export class AgregadoSirope extends AgregadoBebida {
    obtenerCosto(): number {
        return this.bebida.obtenerCosto() + 0.5;
    }
    obtenerDescripcion(): string {
        return this.bebida.obtenerDescripcion() + " Sirope";
    }
}