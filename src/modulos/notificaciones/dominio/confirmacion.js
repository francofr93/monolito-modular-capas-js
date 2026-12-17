export function crearConfirmacion(reserva) {
    return Object.freeze({
        id: 'confirmacion-' + reserva.id, tipo: 'RESERVA_CONFIRMADA',
        reservaId: reserva.id, usuarioId: reserva.usuarioId, salaId: reserva.salaId
    });
}
