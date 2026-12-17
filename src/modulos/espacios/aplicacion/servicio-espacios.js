import { salaHabilitada } from '../dominio/sala.js';
import { RepositorioEspacios } from '../persistencia/repositorio-espacios.js';
export class ServicioEspacios {
    repositorio = new RepositorioEspacios();
    listar() { return this.repositorio.listar(); }
    estaHabilitada(codigo) { return salaHabilitada(this.listar(), codigo); }
}
