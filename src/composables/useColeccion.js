import { onMounted, ref } from "vue";
import {
  DESPLAZAMIENTO_MAX,
  TAMANO_MAX,
  TAMANO_MIN,
} from "../lib/avatar";

const CLAVE = "coleccion-avatares";
export const MAX_COLECCION = 8;

const entre = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;

const esValido = (a) =>
  typeof a?.cara === "string" &&
  a.cara.length <= 3 &&
  /^#[0-9a-f]{6}$/i.test(a.color) &&
  entre(a.tamano, TAMANO_MIN, TAMANO_MAX) &&
  Number.isFinite(a.rotacion) &&
  entre(a.x, -DESPLAZAMIENTO_MAX, DESPLAZAMIENTO_MAX) &&
  entre(a.y, -DESPLAZAMIENTO_MAX, DESPLAZAMIENTO_MAX);

function leer() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardados)
      ? guardados.filter(esValido).slice(0, MAX_COLECCION)
      : [];
  } catch {
    return [];
  }
}

const vuelta = (grados) => ((grados % 360) + 360) % 360;
const huella = ({ cara, color, tamano, rotacion, x, y }) =>
  JSON.stringify([cara, color, tamano, vuelta(rotacion), x, y]);

export function useColeccion() {
  const coleccion = ref([]);

  // Se lee al montar porque la página se genera antes, sin navegador.
  onMounted(() => {
    coleccion.value = leer();
  });

  // Devuelve false si el navegador no deja guardar (por ejemplo, en privado).
  function escribir(lista) {
    coleccion.value = lista;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(lista));
      return true;
    } catch {
      return false;
    }
  }

  const contiene = (avatar) =>
    coleccion.value.some((a) => huella(a) === huella(avatar));
  const agregar = (avatar) => escribir([{ ...avatar }, ...coleccion.value]);
  const quitar = (avatar) =>
    escribir(coleccion.value.filter((a) => huella(a) !== huella(avatar)));

  return { coleccion, contiene, agregar, quitar };
}
