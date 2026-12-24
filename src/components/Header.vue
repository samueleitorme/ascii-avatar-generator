<script setup>
import { IconBrandGithub } from "@tabler/icons-vue";

defineProps({ mensaje: { type: String, required: true } });
</script>

<template>
  <header class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-bold">
    <h1 class="text-xl sm:text-2xl">Generador de avatar ASCII</h1>
    <div class="flex flex-wrap items-center gap-x-6">
      <p role="status" class="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          class="size-4 rounded-full border-2 border-tinta bg-[#d3110b]"
        ></span>
        {{ mensaje }}
      </p>
      <a
        href="https://github.com/samueleitorme/ascii-avatar-generator"
        target="_blank"
        rel="noopener"
        class="flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
      >
        <IconBrandGithub :size="20" aria-hidden="true" /> GitHub
      </a>
    </div>
  </header>
</template>
