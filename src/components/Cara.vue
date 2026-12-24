<script setup>
import { FUENTE, LADO, lineaBase, tintaPara } from "../lib/avatar";

defineProps({ avatar: { type: Object, required: true } });
</script>

<template>
  <svg :viewBox="`0 0 ${LADO} ${LADO}`" aria-hidden="true">
    <slot />
    <g
      class="transition-transform duration-200 motion-reduce:transition-none"
      :style="{
        transform: `translate(${LADO / 2 + avatar.x}px, ${LADO / 2 + avatar.y}px) rotate(${avatar.rotacion}deg)`,
      }"
    >
      <text
        :y="lineaBase(avatar.tamano)"
        text-anchor="middle"
        font-weight="700"
        :font-family="FUENTE"
        :font-size="avatar.tamano"
        :fill="tintaPara(avatar.color)"
        xml:space="preserve"
        >{{ avatar.cara }}</text
      >
    </g>
  </svg>
</template>
