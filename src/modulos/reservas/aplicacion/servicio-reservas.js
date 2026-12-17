import { randomUUID } from 'node:crypto';
import { crearReserva, ErrorReserva } from '../dominio/reserva.js';
import { RepositorioReservas } from '../persistencia/repositorio-reservas.js';
export class ServicioReservas {
    espacios;
    usuarios;
    repositorio;
    constructor(espacios, usuarios, config = {}) {
        this.espacios = espacios;
        this.usuarios = usuarios;
        this.repositorio = new RepositorioReservas(config);
    }
    reservar(solicitud) {
        const reserva = crearReserva(randomUUID(), solicitud);
        if (!this.usuarios.estaActivo(reserva.usuarioId)) {
            throw new ErrorReserva('USUARIO_NO_ACTIVO', 'El usuario no existe o está inactivo.');
        }
        if (!this.espacios.estaHabilitada(reserva.salaId)) {
            throw new ErrorReserva('SALA_NO_DISPONIBLE', 'La sala no está habilitada o no existe.');
        }
        if (!this.repositorio.insertarSiLibre(reserva)) {
            throw new ErrorReserva('SOLAPAMIENTO', 'La sala ya está reservada para ese horario.');
        }
        return reserva;
    }
}
