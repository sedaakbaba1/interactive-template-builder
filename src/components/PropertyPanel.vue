<template>
    <div class="property-panel">

        <div v-if="store.selectedElement">

            <h4 class="property-panel__title">PROPERTIES</h4>

            <h4 class="property-panel-element__name">
                {{ store.selectedElement.type }}
            </h4>

            <TextProperties v-if="
                store.selectedElement.type === 'heading' ||
                store.selectedElement.type === 'text'
            " :element="store.selectedElement" />

            <ButtonProperties v-else-if="
                store.selectedElement.type === 'button'
            " :element="store.selectedElement" />

            <ImageProperties v-else-if="
                store.selectedElement.type === 'image'
            " :element="store.selectedElement" />

            <div class="property-panel__section-title">
                Position
            </div>

            <div class="property-panel__row">
                <div class="property-panel__field">
                    <label>X</label>
                    <input type="number" :value="store.selectedElement.position.x" @input="updatePositionX" />
                </div>

                <div class="property-panel__field">
                    <label>Y</label>
                    <input type="number" :value="store.selectedElement.position.y" @input="updatePositionY" />
                </div>
            </div>

            <div v-if="
                store.selectedElement.type === 'button' ||
                store.selectedElement.type === 'image'
            ">
                <div class="property-panel__section-title">
                    Size
                </div>

                <div class="property-panel__row">
                    <div class="property-panel__field">
                        <label for="width">Width</label>
                        <input id="width" type="number" :value="store.selectedElement.size.width"
                            @input="updateWidth" />
                    </div>

                    <div class="property-panel__field">
                        <label for="height">Height</label>
                        <input id="height" type="number" :value="store.selectedElement.size.height"
                            @input="updateHeight" />
                    </div>
                </div>
            </div>

            <button class="property-panel__delete-button" @click="deleteElement">
                Delete Element
            </button>

        </div>

        <div v-else>
            Select an element
        </div>

    </div>
</template>

<script setup lang="ts">
import "../assets/styles/components/property-panel.scss";
import { useTemplateStore } from "../stores/templateStore";

import TextProperties from "./properties/TextProperties.vue";
import ButtonProperties from "./properties/ButtonProperties.vue";
import ImageProperties from "./properties/ImageProperties.vue";

const store = useTemplateStore();

const updatePositionX = (event: Event) => {
    const target = event.target as HTMLInputElement;

    const selected = store.selectedElement;

    if (selected) {
        selected.position.x = Number(target.value);
    }
}

const updatePositionY = (event: Event) => {
    const target = event.target as HTMLInputElement;

    const selected = store.selectedElement;

    if (selected) {
        selected.position.y = Number(target.value);
    }
}

const updateWidth = (event: Event) => {
    const target = event.target as HTMLInputElement;

    const selected = store.selectedElement;

    if (
        selected &&
        (selected.type === "button" ||
            selected.type === "image")
    ) {
        selected.size.width = Number(target.value);
    }
}

const updateHeight = (event: Event) => {
    const target = event.target as HTMLInputElement;

    const selected = store.selectedElement;

    if (
        selected &&
        (selected.type === "button" ||
            selected.type === "image")
    ) {
        selected.size.height = Number(target.value);
    }
}

const deleteElement = () => {
    const selected = store.selectedElement;

    if (!selected) {
        return;
    }

    store.removeElement(selected.id);
}
</script>