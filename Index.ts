import { IBebida } from "./IBebida";
import { CafeSolo } from "./CafeSolo";
import { AgregadoLeche } from "./AgregadoLeche";
import { AgregadoSirope } from "./AgregadoSirope";
let bebida: IBebida = new CafeSolo();

bebida = new AgregadoLeche(bebida);

bebida = new AgregadoSirope(bebida);

console.log("Descripción:", bebida.obtenerDescripcion());
console.log("Costo final: $" + bebida.obtenerCosto());