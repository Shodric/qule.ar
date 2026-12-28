/**
 * SOLO PARA LA RAMA `staging`: no va a `main`. Adelanta tres días las fechas de Año Nuevo de "Nadie brinda solo", así
 * se prueba antes de que salga: el lunes 28 hace de 31 y el martes 29 hace de 1. Las horas son las mismas.
 * Mira la dirección de la app: en producción y en las pruebas automáticas no cambia nada, aunque se mezcle por error.
 */
const DAYS_EARLY = 3;

/** Cuánto se adelantan las fechas en esa dirección, en milisegundos. */
export const festiveShift = (hostname: string) => (hostname.startsWith("staging-") ? DAYS_EARLY * 24 * 3_600_000 : 0);
