import urlFuente from "@fontsource/space-mono/files/space-mono-latin-700-normal.woff2?url";
import { BORDE, FUENTE, LADO, lineaBase, tintaPara } from "./avatar";

const ESCALA_PNG = 4;
const CENTRO = LADO / 2;

export async function crearPng({ cara, color, tamano, rotacion, x, y }) {
  const fuente = `700 ${tamano}px ${FUENTE}`;
  await document.fonts.load(fuente, cara || " ");

  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = LADO * ESCALA_PNG;
  const ctx = lienzo.getContext("2d");
  const tinta = tintaPara(color);

  ctx.scale(ESCALA_PNG, ESCALA_PNG);
  ctx.beginPath();
  ctx.arc(CENTRO, CENTRO, CENTRO - BORDE / 2, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.translate(CENTRO + x, CENTRO + y);
  ctx.rotate((rotacion * Math.PI) / 180);
  ctx.font = fuente;
  ctx.textAlign = "center";
  ctx.fillStyle = tinta;
  ctx.fillText(cara, 0, lineaBase(tamano));
  ctx.restore();

  ctx.lineWidth = BORDE;
  ctx.strokeStyle = tinta;
  ctx.stroke();

  return new Promise((resolver, rechazar) =>
    lienzo.toBlob(
      (blob) => (blob ? resolver(blob) : rechazar(new Error("PNG vacío"))),
      "image/png"
    )
  );
}

const escapar = (texto) =>
  texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function fuenteEnBase64() {
  const respuesta = await fetch(urlFuente);
  if (!respuesta.ok) throw new Error(`Fuente no disponible: ${respuesta.status}`);
  const bytes = new Uint8Array(await respuesta.arrayBuffer());
  return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(""));
}

// La fuente va dentro del archivo para que se vea igual en cualquier equipo.
export async function crearSvg({ cara, color, tamano, rotacion, x, y }) {
  const fuente = await fuenteEnBase64();
  const tinta = tintaPara(color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LADO} ${LADO}" width="${LADO}" height="${LADO}">
<style>@font-face{font-family:"Space Mono";font-weight:700;src:url(data:font/woff2;base64,${fuente}) format("woff2")}</style>
<clipPath id="recorte"><circle cx="${CENTRO}" cy="${CENTRO}" r="${CENTRO - BORDE / 2}"/></clipPath>
<circle cx="${CENTRO}" cy="${CENTRO}" r="${CENTRO - BORDE / 2}" fill="${color}"/>
<g clip-path="url(#recorte)"><text transform="translate(${CENTRO + x} ${CENTRO + y}) rotate(${rotacion})" y="${lineaBase(tamano)}" text-anchor="middle" font-family="'Space Mono', monospace" font-weight="700" font-size="${tamano}" fill="${tinta}" xml:space="preserve">${escapar(cara)}</text></g>
<circle cx="${CENTRO}" cy="${CENTRO}" r="${CENTRO - BORDE / 2}" fill="none" stroke="${tinta}" stroke-width="${BORDE}"/>
</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

export function descargar(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombre;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
