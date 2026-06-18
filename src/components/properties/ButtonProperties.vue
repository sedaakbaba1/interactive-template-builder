<template>
    <label>Text</label>

    <input :value="element.text" @input="updateText" />

    <label>Background Color</label>

    <div class="property-panel__color-row">
        <input class="property-panel__color-picker" type="color" :value="element.backgroundColor"
            @input="updateBackgroundColor" />

        <input :value="element.backgroundColor" @input="updateBackgroundColor" />
    </div>

    <label>Text Color</label>

    <div class="property-panel__color-row">
        <input class="property-panel__color-picker" type="color" :value="element.textColor" @input="updateTextColor" />

        <input :value="element.textColor" @input="updateTextColor" />
    </div>

    <label>Border Radius</label>

    <div class="property-panel__radius-row">
        <input type="range" min="0" max="50" :value="element.borderRadius" @input="updateBorderRadius" />

        <span>
            {{ element.borderRadius }}px
        </span>
    </div>
</template>

<script setup lang="ts">
import type { ButtonElement }
    from "../../types/template";

const props = defineProps<{
    element: ButtonElement;
}>();

const updateText = (
    event: Event
) => {
    props.element.text = (
        event.target as HTMLInputElement
    ).value;
};

const updateBackgroundColor = (
    event: Event
) => {
    props.element.backgroundColor = (
        event.target as HTMLInputElement
    ).value;
};

const updateTextColor = (
    event: Event
) => {
    props.element.textColor = (
        event.target as HTMLInputElement
    ).value;
};

const updateBorderRadius = (
    event: Event
) => {
    props.element.borderRadius =
        Number(
            (
                event.target as HTMLInputElement
            ).value
        );
};
</script>