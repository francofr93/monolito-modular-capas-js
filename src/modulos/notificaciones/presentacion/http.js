import { Router } from 'express';

export function crearHttpNotificaciones(servicio) {
  const router = Router();
  router.get('/', (_req, res) => res.json(servicio.listar()));
  return router;
}
