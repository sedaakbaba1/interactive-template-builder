<template>
    <div class="template-element" :style="elementStyles" :class="{
        'template-element--selected': isSelected,
    }" @click.stop="store.selectElement(element.id)" @mousedown="startDrag">
        <h1 v-if="element.type === 'heading'" :style="{
            fontSize: `${element.fontSize}px`,
            color: element.color,
            textAlign: element.alignment,
        }">
            {{ element.content }}
        </h1>

        <p v-else-if="element.type === 'text'" :style="{
            fontSize: `${element.fontSize}px`,
            color: element.color,
            textAlign: element.alignment,
        }">
            {{ element.content }}
        </p>

        <button v-else-if="element.type === 'button'" :style="{
            width: '100%',
            height: '100%',
            backgroundColor: element.backgroundColor,
            color: element.textColor,
            borderRadius: `${element.borderRadius}px`,
            border: 'none',
            cursor: 'pointer',
        }">
            {{ element.text }}
        </button>

        <div v-else-if="
            element.type === 'divider'
        " class="template-element__divider" />

        <div v-if="
            element.type === 'image' &&
            !element.url
        " class="template-element__image-placeholder">
            <span>
                {{ element.size.width }}
                x
                {{ element.size.height }}
            </span>
        </div>

        <img v-else-if="
            element.type === 'image'
        " :src="element.url" :alt="element.altText" class="template-element__image" />

        <div v-if="isSelected" class="template-element__resize-handle" @mousedown.stop="startResize" />
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import "../assets/styles/components/template-element.scss";

import type { TemplateElement } from "../types/template";

import { useTemplateStore } from "../stores/templateStore";
import { useElementInteraction } from "../composables/useElementInteraction";

const props = defineProps<{
    element: TemplateElement;
}>();

const store = useTemplateStore();

const {
    startDrag,
    startResize,
} = useElementInteraction(
    props.element
);

const isSelected = computed(
    () =>
        store.selectedElementId ===
        props.element.id
);

const elementStyles = computed(
    () => ({
        left: `${props.element.position.x}px`,
        top: `${props.element.position.y}px`,
        width: `${props.element.size.width}px`,
        height: `${props.element.size.height}px`,
    })
);
</script>