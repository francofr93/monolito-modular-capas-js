export function salaHabilitada(salas, codigo) {
    return salas.some(sala => sala.codigo === codigo && sala.habilitada);
}
