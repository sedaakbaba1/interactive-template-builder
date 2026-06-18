import type { Template } from "../types/template";

const API_URL =
    "http://localhost:3000/api/templates";

export const templateApi = {
    async getTemplates(): Promise<Template[]> {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(
                "Failed to fetch templates"
            );
        }

        return response.json();
    },

    async saveTemplate(
        template: Template
    ): Promise<void> {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json",
            },
            body: JSON.stringify(template),
        });

        if (!response.ok) {
            throw new Error(
                "Failed to save template"
            );
        }
    },

    async deleteTemplate(
        id: string
    ): Promise<void> {
        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE",
            }
        );

        if (!response.ok) {
            throw new Error(
                "Failed to delete template"
            );
        }
    },
};