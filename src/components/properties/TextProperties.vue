<template>
    <label>Content</label>
    <input :value="element.content" @input="updateContent" />

    <label>Font Size</label>
    <input type="number" :value="element.fontSize" @input="updateFontSize" />

    <label>Color</label>

    <div class="property-panel__color-row">
        <input class="property-panel__color-picker" type="color" :value="element.color" @input="updateColor" />

        <input :value="element.color" @input="updateColor" />
    </div>

    <label>Alignment</label>

    <select :value="element.alignment" @change="updateAlignment">
        <option value="left">
            Left
        </option>

        <option value="center">
            Center
        </option>

        <option value="right">
            Right
        </option>
    </select>
</template>

<script setup lang="ts">
import type {
    HeadingElement,
    TextElement,
} from "../../types/template";

const props = defineProps<{
    element:
    | HeadingElement
    | TextElement;
}>();

const updateContent = (
    event: Event
) => {
    props.element.content = (
        event.target as HTMLInputElement
    ).value;
};

const updateFontSize = (
    event: Event
) => {
    props.element.fontSize = Number(
        (
            event.target as HTMLInputElement
        ).value
    );
};

const updateColor = (
    event: Event
) => {
    props.element.color = (
        event.target as HTMLInputElement
    ).value;
};

const updateAlignment = (
    event: Event
) => {
    props.element.alignment = (
        event.target as HTMLSelectElement
    ).value as
        | "left"
        | "center"
        | "right";
};
</script>