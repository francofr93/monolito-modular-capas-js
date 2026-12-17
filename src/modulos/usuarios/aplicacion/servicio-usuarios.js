import { usuarioActivo } from '../dominio/usuario.js';
import { RepositorioUsuarios } from '../persistencia/repositorio-usuarios.js';
export class ServicioUsuarios {
    repositorio = new RepositorioUsuarios();
    listar() { return this.repositorio.listar(); }
    estaActivo(codigo) { return usuarioActivo(this.listar(), codigo); }
}
