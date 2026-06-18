<template>
    <div class="element-palette">
        <h2 class="element-palette__title">
            Elements
        </h2>

        <button v-for="element in elements" :key="element.type" class="element-palette__card" draggable="true"
            @dragstart="handleDragStart($event, element.type)" @click=" store.addElement(element.type)">
            <span class="element-palette__icon">
                {{ element.icon }}
            </span>

            <span class="element-palette__label">
                {{ element.label }}
            </span>
        </button>
    </div>
</template>

<script setup lang="ts">
import "../assets/styles/components/element-palette.scss";
import { useTemplateStore } from "../stores/templateStore";
import type { ElementType } from "../types/template";

interface PaletteItem {
    label: string;
    type: ElementType;
    icon: string;
}

const elements: PaletteItem[] = [
    {
        label: "Heading",
        type: "heading",
        icon: "H",
    },
    {
        label: "Text",
        type: "text",
        icon: "T",
    },
    {
        label: "Button",
        type: "button",
        icon: "□",
    },
    {
        label: "Image",
        type: "image",
        icon: "▣",
    },
    {
        label: "Divider",
        type: "divider",
        icon: "-",
    },
];


const store = useTemplateStore();

const handleDragStart = (
    event: DragEvent,
    type: ElementType
) => {
    event.dataTransfer?.setData(
        "elementType",
        type
    );
};

</script>