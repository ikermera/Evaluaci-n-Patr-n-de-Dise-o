import { IBebida } from "./IBebida";
export class CafeSolo implements IBebida {
    obtenerCosto(): number {
        return 1.7;
    }
    obtenerDescripcion(): string {
        return "Cafe,";
    }
}