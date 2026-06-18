<template>
  <section class="canvas" @click="store.clearElement()">
    <div class="canvas__area" :class="{
      'canvas__area--drag-over': isDragOver
    }" @dragover.prevent="isDragOver = true" @dragleave="isDragOver = false" @drop="handleDrop">
      <TemplateElement v-for="element in store.elements" :key="element.id" :element="element" />
    </div>
  </section>
</template>

<script setup lang="ts">
import TemplateElement from "./TemplateElement.vue";
import "../assets/styles/components/canvas.scss"
import { useTemplateStore } from "../stores/templateStore";
import type { ElementType } from "../types/template";

import { ref } from "vue";

const store = useTemplateStore();

const isDragOver = ref(false);

const handleDrop = (
  event: DragEvent
) => {
  isDragOver.value = false;
  
  const type = event.dataTransfer?.getData(
    "elementType"
  ) as ElementType;

  if (!type) {
    return;
  }

  store.addElement(type);
};
</script>