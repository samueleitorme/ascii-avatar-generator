<script setup>
import { computed, reactive, ref } from "vue";
import {
  IconMinus,
  IconPlus,
  IconRotate2,
  IconRotateClockwise2,
} from "@tabler/icons-vue";
import Footer from "./components/Footer.vue";
import Guia from "./components/Guia.vue";
import Header from "./components/Header.vue";
import Visor from "./components/Visor.vue";
import { MAX_COLECCION, useColeccion } from "./composables/useColeccion";
import {
  AVATAR_INICIAL,
  CARAS,
  COLORES,
  DESPLAZAMIENTO_MAX,
  PASO_TAMANO,
  TAMANO_MAX,
  TAMANO_MIN,
  tintaPara,
} from "./lib/avatar";
import { crearPng, crearSvg, descargar } from "./lib/exportar";

const avatar = reactive({ ...AVATAR_INICIAL });
const mensaje = ref("listo");
const { coleccion, contiene, agregar, quitar } = useColeccion();

const guardado = computed(() => contiene(avatar));
const tema = computed(() => ({
  "--fondo": avatar.color,
  "--tinta": tintaPara(avatar.color),
}));

function cambiar(cambios, aviso) {
  Object.assign(avatar, cambios);
  mensaje.value = aviso;
}

const escalar = (paso) =>
  cambiar(
    { tamano: Math.min(TAMANO_MAX, Math.max(TAMANO_MIN, avatar.tamano + paso)) },
    paso > 0 ? "más grande" : "más pequeña"
  );
const girar = (grados) =>
  cambiar({ rotacion: avatar.rotacion + grados }, "girada");
const elegirCara = ({ cara, rotacion }) =>
  cambiar({ cara, rotacion }, `cara ${cara}`);
const reiniciar = () => cambiar(AVATAR_INICIAL, "reiniciado");

// Al azar, pero nunca la misma cara ni el mismo color dos veces seguidas.
const alguno = (lista) => lista[Math.floor(Math.random() * lista.length)];
function alAzar() {
  const { cara, rotacion } = alguno(CARAS.filter((c) => c.cara !== avatar.cara));
  const { hex } = alguno(COLORES.filter((c) => c.hex !== avatar.color));
  cambiar({ cara, rotacion, color: hex, x: 0, y: 0 }, "cara al azar");
}

function alternarGuardado() {
  if (guardado.value) {
    quitar(avatar);
    mensaje.value = "quitado de tu colección";
  } else if (coleccion.value.length >= MAX_COLECCION) {
    mensaje.value = "colección llena: quita uno antes";
  } else {
    mensaje.value = agregar(avatar)
      ? "guardado en tu colección"
      : "guardado solo hasta que cierres la página";
  }
}

async function bajar(crear, nombre) {
  try {
    descargar(await crear(avatar), nombre);
    mensaje.value = `${nombre} descargado`;
  } catch (error) {
    console.error(error);
    mensaje.value = "no se pudo descargar";
  }
}

async function copiar() {
  try {
    // Safari exige recibir la promesa, no la imagen ya creada.
    await navigator.clipboard.write([
      new ClipboardItem({ "image/png": crearPng(avatar) }),
    ]);
    mensaje.value = "imagen copiada";
  } catch (error) {
    console.error(error);
    mensaje.value = "tu navegador no deja copiar la imagen";
  }
}
</script>

<template>
  <div
    class="flex min-h-screen flex-col gap-4 bg-fondo p-4 font-mono text-tinta transition-colors duration-200 motion-reduce:transition-none sm:gap-5 sm:p-7"
    :style="tema"
  >
    <Header :mensaje="mensaje" />

    <main class="flex flex-1 flex-col gap-4 sm:gap-5">
      <Visor
        :avatar="avatar"
        :coleccion="coleccion"
        @recuperar="(a) => cambiar(a, 'recuperado de tu colección')"
      />

      <!-- CARAS -->
      <div
        role="group"
        aria-label="Caras de ejemplo"
        class="grid grid-cols-4 gap-2.5 sm:grid-cols-8 2xl:grid-cols-16"
      >
        <button
          v-for="opcion in CARAS"
          :key="opcion.cara"
          type="button"
          class="boton px-0 text-lg"
          :class="{ 'boton-lleno': opcion.cara === avatar.cara }"
          :aria-pressed="opcion.cara === avatar.cara"
          @click="elegirCara(opcion)"
        >
          {{ opcion.cara }}
        </button>
      </div>

      <!-- CARA, COLOR Y POSICIÓN -->
      <div class="barra flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4">
        <label class="flex items-center gap-3">
          Tu cara
          <input
            v-model="avatar.cara"
            type="text"
            maxlength="3"
            autocomplete="off"
            spellcheck="false"
            class="h-11 w-24 bg-white text-center text-xl font-bold text-noche"
          />
        </label>

        <div role="group" aria-label="Colores" class="flex flex-wrap gap-3.5">
          <button
            v-for="{ nombre, hex } in COLORES"
            :key="hex"
            type="button"
            class="size-11 rounded-full"
            :class="{ 'ring-3 ring-white ring-offset-3 ring-offset-noche': hex === avatar.color }"
            :style="{ backgroundColor: hex }"
            :title="nombre"
            :aria-label="nombre"
            :aria-pressed="hex === avatar.color"
            @click="cambiar({ color: hex }, nombre.toLowerCase())"
          ></button>
        </div>

        <label class="flex items-center gap-3">
          Otro color
          <input v-model="avatar.color" type="color" class="h-11 w-14" />
        </label>

        <div class="flex flex-1 basis-72 flex-wrap gap-x-6 gap-y-2">
          <label
            v-for="eje in ['x', 'y']"
            :key="eje"
            class="flex min-h-11 flex-1 basis-40 items-center gap-3"
          >
            <span class="w-16 whitespace-nowrap">{{ eje.toUpperCase() }}: {{ avatar[eje] }}</span>
            <input
              v-model.number="avatar[eje]"
              type="range"
              :min="-DESPLAZAMIENTO_MAX"
              :max="DESPLAZAMIENTO_MAX"
              class="h-11 min-w-0 flex-1 accent-white"
            />
          </label>
        </div>
      </div>

      <!-- ACCIONES -->
      <div class="flex flex-wrap justify-between gap-2.5">
        <div class="flex flex-wrap gap-2.5 max-sm:w-full max-sm:*:flex-auto">
          <button
            type="button"
            class="boton"
            aria-label="Reducir"
            :disabled="avatar.tamano <= TAMANO_MIN"
            @click="escalar(-PASO_TAMANO)"
          >
            <IconMinus :size="20" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="boton"
            aria-label="Ampliar"
            :disabled="avatar.tamano >= TAMANO_MAX"
            @click="escalar(PASO_TAMANO)"
          >
            <IconPlus :size="20" aria-hidden="true" />
          </button>
          <button type="button" class="boton" aria-label="Girar a la izquierda" @click="girar(-90)">
            <IconRotate2 :size="20" aria-hidden="true" />
          </button>
          <button type="button" class="boton" aria-label="Girar a la derecha" @click="girar(90)">
            <IconRotateClockwise2 :size="20" aria-hidden="true" />
          </button>
          <button type="button" class="boton" @click="alAzar">Al azar</button>
          <button type="button" class="boton" @click="alternarGuardado">
            {{ guardado ? "Quitar" : "Guardar" }}
          </button>
          <button type="button" class="boton" @click="reiniciar">Reiniciar</button>
        </div>
        <div class="flex flex-wrap gap-2.5 max-sm:w-full max-sm:*:flex-auto">
          <button type="button" class="boton" @click="copiar">Copiar</button>
          <button type="button" class="boton" @click="bajar(crearSvg, 'avatar.svg')">
            Bajar SVG
          </button>
          <button type="button" class="boton boton-lleno" @click="bajar(crearPng, 'avatar.png')">
            Bajar PNG
          </button>
        </div>
      </div>
    </main>

    <Guia />

    <Footer />
  </div>
</template>
