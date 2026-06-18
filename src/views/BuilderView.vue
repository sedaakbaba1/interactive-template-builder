<template>
  <div class="builder">
    <header class="builder__header">
      <h3>Interactive Template Builder</h3>
    </header>

    <main class="builder__workspace">
      <ElementPalette />
      <Canvas />
      <PropertyPanel />
    </main>

    <footer class="builder__actions">
      <div class="builder__action-buttons">
        <div class="builder__dropdown">
          <button @click="isMenuOpen = !isMenuOpen">
            + New {{ isMenuOpen ? "▲" : "▼" }}
          </button>

          <div v-if="isMenuOpen" class="builder__dropdown-menu">
            <button @click="createNewTemplate">
              New Template
            </button>

            <button @click="openTemplates">
              Open Templates
            </button>
          </div>
        </div>
        <button @click="saveTemplate">Save</button>
        <button @click="exportJson">Export JSON</button>
        <button @click="triggerImport">Import JSON</button>
        <input ref="fileInput" type="file" accept=".json" style="display: none" @change="handleImportJson" />
      </div>

      <div class="builder__template-info">
        <label for="template-name">Template:</label>
        <input id="template-name" v-model="store.templateName" />
      </div>

      <div v-if="message" class="builder__message" :class="{
        'builder__message--success': messageType === 'success',
        'builder__message--error': messageType === 'error',
      }">
        {{ message }}
      </div>


    </footer>

    <TemplatesModal :is-open="showTemplatesModal" :templates="templates" @close="showTemplatesModal = false"
      @load="loadTemplate" @delete="deleteTemplate" />
  </div>
</template>

<script setup lang="ts">
import "../assets/styles/views/builder-view.scss";

import { ref } from "vue";

import ElementPalette from "../components/ElementPalette.vue";
import Canvas from "../components/Canvas.vue";
import PropertyPanel from "../components/PropertyPanel.vue";
import TemplatesModal from "../components/TemplatesModal.vue";

import { useTemplateStore } from "../stores/templateStore";

import { useKeyboardShortcuts } from "../composables/useKeyboardShortcuts";
import { useNotification } from "../composables/useNotification";
import { useTemplateManager } from "../composables/useTemplateManager";

import type { Template } from "../types/template";

const store = useTemplateStore();

const isMenuOpen = ref(false);
const showTemplatesModal = ref(false);
const templates = ref<Template[]>([]);
const fileInput =
  ref<HTMLInputElement | null>(null);

const triggerImport = () => {
  fileInput.value?.click();
};

const {
  message,
  messageType,
  showMessage,
} = useNotification();

const {
  createNewTemplate,
  saveTemplate,
  openTemplates,
  deleteTemplate,
  loadTemplate,
  exportJson,
  importJson,
} = useTemplateManager({
  templates,
  showTemplatesModal,
  isMenuOpen,
  showMessage,
});

useKeyboardShortcuts();

const handleImportJson = async (
  event: Event
) => {
  const file = (
    event.target as HTMLInputElement
  ).files?.[0];

  if (!file) {
    return;
  }

  await importJson(file);

  (
    event.target as HTMLInputElement
  ).value = "";
};
</script>