// Medidas del avatar en su propio lienzo de 320 × 320. La vista previa y las
// dos exportaciones usan los mismos números, así que siempre coinciden.
export const LADO = 320;
export const BORDE = 8;
export const TAMANO_MIN = 80;
export const TAMANO_MAX = 176;
export const PASO_TAMANO = 16;
export const DESPLAZAMIENTO_MAX = 50;
export const FUENTE = '"Space Mono", ui-monospace, monospace';

const NEGRO = "#111111";
const BLANCO = "#ffffff";

// Distancia del centro a la línea base, en proporción al tamaño de letra.
const LINEA_BASE = 0.35;
export const lineaBase = (tamano) => tamano * LINEA_BASE;

export const AVATAR_INICIAL = Object.freeze({
  cara: ">.<",
  color: "#fcc602",
  tamano: 128,
  rotacion: 0,
  x: 0,
  y: 0,
});

export const COLORES = [
  { nombre: "Amarillo oro", hex: "#fcc602" },
  { nombre: "Naranja", hex: "#fa944e" },
  { nombre: "Rojo", hex: "#ff6662" },
  { nombre: "Rosa", hex: "#ff90ee" },
  { nombre: "Azul", hex: "#4ca9fd" },
  { nombre: "Verde azulado", hex: "#8ff2d7" },
  { nombre: "Verde", hex: "#9be43a" },
  { nombre: "Morado", hex: "#ad8fff" },
];

// Las caras que se leen de lado llevan el giro que las pone derechas.
export const CARAS = [
  { cara: ">.<", rotacion: 0 },
  { cara: "^.^", rotacion: 0 },
  { cara: "u.u", rotacion: 0 },
  { cara: "¤.¤", rotacion: 0 },
  { cara: "▬_▬", rotacion: 0 },
  { cara: "o_O", rotacion: 0 },
  { cara: "-_-", rotacion: 0 },
  { cara: "x_x", rotacion: 0 },
  { cara: "T_T", rotacion: 0 },
  { cara: "=)", rotacion: 90 },
  { cara: ":D", rotacion: 90 },
  { cara: ":3", rotacion: 90 },
  { cara: ":P", rotacion: 90 },
  { cara: ":o", rotacion: 90 },
  { cara: ":v", rotacion: 90 },
  { cara: "B)", rotacion: 90 },
];

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const canal = parseInt(hex.slice(i, i + 2), 16) / 255;
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Negro o blanco, el que más contraste tenga con el color elegido.
export function tintaPara(hex) {
  const l = luminancia(hex);
  return (l + 0.05) / 0.056 >= 1.05 / (l + 0.05) ? NEGRO : BLANCO;
}
