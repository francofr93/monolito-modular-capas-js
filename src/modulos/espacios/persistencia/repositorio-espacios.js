export class RepositorioEspacios {
    salas = [
        { codigo: 'A-101', habilitada: true },
        { codigo: 'B-202', habilitada: false }
    ];
    listar() { return this.salas.map(sala => ({ ...sala })); }
}
