import type { Ref } from "vue";

import { useTemplateStore } from "../stores/templateStore";

import { templateApi } from "../services/templateApi";

import type { Template } from "../types/template";

interface UseTemplateManagerOptions {
    templates: Ref<Template[]>;
    showTemplatesModal: Ref<boolean>;
    isMenuOpen: Ref<boolean>;

    showMessage: (
        type: "success" | "error",
        text: string
    ) => void;
}

export const useTemplateManager = ({
    templates,
    showTemplatesModal,
    isMenuOpen,
    showMessage,
}: UseTemplateManagerOptions) => {
    const store = useTemplateStore();

    const createNewTemplate = () => {
        if (store.elements.length > 0) {
            const confirmed = confirm(
                "Create a new template? Unsaved changes will be lost."
            );

            if (!confirmed) return;
        }

        store.templateId = null;
        store.templateName =
            "Untitled Template";

        store.elements = [];
        store.selectedElementId = null;

        isMenuOpen.value = false;
    };

    const saveTemplate = async () => {
        if (store.elements.length === 0) {
            showMessage(
                "error",
                "Cannot save an empty template"
            );
            return;
        }

        const now =
            new Date().toISOString();

        const template: Template = {
            id:
                store.templateId ??
                crypto.randomUUID(),
            name: store.templateName,
            elements: store.elements,
            canvasSize: {
                width: 400,
                height: 500,
            },
            backgroundColor: "#fff",
            createdAt: now,
            updatedAt: now,
        };

        store.templateId = template.id;

        try {

            await templateApi.saveTemplate(
                template
            );

            showMessage(
                "success",
                "✓ Template saved"
            );
        } catch {
            showMessage(
                "error",
                "Failed to save template"
            );
        }
    };

    const openTemplates = async () => {
        try {
            isMenuOpen.value = false;

            templates.value =
                await templateApi.getTemplates();

            showTemplatesModal.value = true;
        } catch {
            showMessage(
                "error",
                "Failed to load templates"
            );
        }
    };

    const deleteTemplate = async (
        id: string
    ) => {
        const confirmed = confirm(
            "Delete this template?"
        );

        if (!confirmed) return;

        try {
            await templateApi.deleteTemplate(
                id
            );

            templates.value =
                templates.value.filter(
                    template =>
                        template.id !== id
                );

            showMessage(
                "success",
                "Template deleted"
            );
        } catch {
            showMessage(
                "error",
                "Failed to delete template"
            );
        }
    };

    const loadTemplate = (
        template: Template
    ) => {
        store.templateId = template.id;

        store.templateName =
            template.name;

        store.elements = [
            ...template.elements,
        ];

        store.selectedElementId = null;

        showTemplatesModal.value =
            false;

        showMessage(
            "success",
            "Template loaded"
        );
    };

    const exportJson = () => {
        if (store.elements.length === 0) {
            showMessage(
                "error",
                "Cannot export an empty template"
            );
            return;
        }

        const blob = new Blob(
            [
                JSON.stringify(
                    store.elements,
                    null,
                    2
                ),
            ],
            {
                type: "application/json",
            }
        );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            `${store.templateName}.json`;

        link.click();

        URL.revokeObjectURL(url);
    };

    const importJson = async (
        file: File
    ) => {
        try {
            const text =
                await file.text();

            const elements =
                JSON.parse(text);

            store.elements = elements;

            store.selectedElementId =
                null;

            showMessage(
                "success",
                "Template imported"
            );
        } catch {
            showMessage(
                "error",
                "Invalid JSON file"
            );
        }
    };

    return {
        createNewTemplate,
        saveTemplate,
        openTemplates,
        deleteTemplate,
        loadTemplate,
        exportJson,
        importJson,
    };
};