export class RepositorioNotificaciones {
    registros = [];
    guardar(confirmacion) { this.registros.push(confirmacion); }
    listar() { return [...this.registros]; }
}
