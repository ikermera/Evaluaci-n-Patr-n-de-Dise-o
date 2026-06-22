import { IBebida } from "./IBebida";
export abstract class AgregadoBebida implements IBebida {
    protected bebida: IBebida;

    constructor(bebida: IBebida) {
        this.bebida = bebida;
    }

    obtenerCosto(): number {
        return this.bebida.obtenerCosto();
    }

    obtenerDescripcion(): string {
        return this.bebida.obtenerDescripcion();
    }
}