export class RepositorioUsuarios {
    usuarios = [
        { id: 'U-001', nombre: 'Ana Pérez', activo: true },
        { id: 'U-002', nombre: 'Luis Mora', activo: false }
    ];
    listar() { return this.usuarios.map(usuario => ({ ...usuario })); }
}
