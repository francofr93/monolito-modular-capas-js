export function usuarioActivo(usuarios, codigo) {
    return usuarios.some(usuario => usuario.id === codigo && usuario.activo);
}
