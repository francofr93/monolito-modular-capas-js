export class FlujoReserva {
    reservas;
    notificaciones;
    constructor(reservas, notificaciones) {
        this.reservas = reservas;
        this.notificaciones = notificaciones;
    }
    ejecutar(solicitud) {
        const reserva = this.reservas.reservar(solicitud);
        try {
            this.notificaciones.registrarConfirmacion(reserva);
            return { ...reserva, confirmacion: 'registrada' };
        }
        catch {
            return { ...reserva, confirmacion: 'no_registrada' };
        }
    }
}
