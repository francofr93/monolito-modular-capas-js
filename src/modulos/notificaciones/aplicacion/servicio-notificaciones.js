import { crearConfirmacion } from '../dominio/confirmacion.js';
import { RepositorioNotificaciones } from '../persistencia/repositorio-notificaciones.js';
export class ServicioNotificaciones {
    repositorio = new RepositorioNotificaciones();
    registrarConfirmacion(reserva) {
        const confirmacion = crearConfirmacion(reserva);
        this.repositorio.guardar(confirmacion);
        return confirmacion;
    }
    listar() { return this.repositorio.listar(); }
}
