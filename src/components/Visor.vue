<script setup>
import { BORDE, LADO } from "../lib/avatar";
import Cara from "./Cara.vue";

defineProps({
  avatar: { type: Object, required: true },
  coleccion: { type: Array, required: true },
});
defineEmits(["recuperar"]);

const ESQUINAS = [
  "top-0 left-0 border-t-5 border-l-5",
  "top-0 right-0 border-t-5 border-r-5",
  "bottom-0 left-0 border-b-5 border-l-5",
  "bottom-0 right-0 border-b-5 border-r-5",
];
</script>

<template>
  <section
    aria-label="Vista previa"
    class="relative flex flex-1 flex-col items-center justify-center gap-4 overflow-hidden p-5 sm:min-h-[350px]"
  >
    <div
      v-for="esquina in ESQUINAS"
      :key="esquina"
      aria-hidden="true"
      class="absolute size-12 border-tinta"
      :class="esquina"
    ></div>

    <div
      role="img"
      :aria-label="`Avatar con la cara ${avatar.cara}`"
      class="flex w-full items-center justify-center sm:absolute sm:inset-5 sm:w-auto"
    >
      <Cara :avatar="avatar" class="h-72 max-w-full overflow-visible sm:h-full">
        <!-- Guía: lo que queda dentro del círculo es lo que se descarga. -->
        <circle
          :cx="LADO / 2"
          :cy="LADO / 2"
          :r="(LADO - BORDE) / 2"
          fill="none"
          stroke="var(--tinta)"
          stroke-opacity="0.45"
          stroke-dasharray="3 7"
        />
      </Cara>
    </div>

    <ul
      v-if="coleccion.length"
      aria-label="Tu colección"
      class="relative flex flex-wrap justify-center gap-3 sm:absolute sm:top-1/2 sm:right-6 sm:grid sm:-translate-y-1/2 sm:grid-flow-col sm:grid-rows-4"
    >
      <li v-for="(guardado, i) in coleccion" :key="i">
        <button
          type="button"
          class="block size-14 overflow-hidden rounded-full border-3 border-tinta"
          :style="{ backgroundColor: guardado.color }"
          :aria-label="`Recuperar ${guardado.cara}`"
          @click="$emit('recuperar', guardado)"
        >
          <Cara :avatar="guardado" />
        </button>
      </li>
    </ul>
  </section>
</template>
