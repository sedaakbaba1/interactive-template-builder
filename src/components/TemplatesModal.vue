<template>
    <div v-if="isOpen" class="builder__modal-overlay">
        <div class="builder__modal">
            <div class="builder__modal-header">
                <h3>Saved Templates</h3>

                <button class="builder__modal-close" @click="emit('close')">
                    ✕
                </button>
            </div>

            <div v-for="template in templates" :key="template.id" class="builder__template-row">
                <span>{{ template.name }}</span>

                <div class="builder__template-actions">
                    <button class="builder__template-open" @click="emit('load', template)">
                        Open
                    </button>

                    <button class="builder__template-delete" @click="emit('delete', template.id)">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Template } from "../types/template";

interface Props {
    templates: Template[];
    isOpen: boolean;
}

defineProps<Props>();

const emit = defineEmits<{
    close: [];
    load: [template: Template];
    delete: [id: string];
}>();
</script>