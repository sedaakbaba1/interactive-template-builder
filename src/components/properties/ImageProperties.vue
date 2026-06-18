<template>
    <label>Image URL</label>

    <input :value="element.url" @input="updateUrl" />

    <label>Alt Text</label>

    <input :value="element.altText" @input="updateAltText" />
</template>

<script setup lang="ts">
import type { ImageElement }
    from "../../types/template";

const props = defineProps<{
    element: ImageElement;
}>();

const updateUrl = (
    event: Event
) => {
    props.element.url = (
        event.target as HTMLInputElement
    ).value;
};

const updateAltText = (
    event: Event
) => {
    props.element.altText = (
        event.target as HTMLInputElement
    ).value;
};
</script>