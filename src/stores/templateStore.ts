import { defineStore } from "pinia";
import type {
  ElementType,
  TemplateElement,
} from "../types/template";

interface State {
  elements: TemplateElement[];
  selectedElementId: string | null;
  templateName: string;
  templateId: string | null;
}

const createElementMap: Record<
  ElementType,
  (id: string) => TemplateElement
> = {
  heading: (id) => ({
    id,
    type: "heading",
    content: "Heading",
    fontSize: 24,
    color: "#000",
    alignment: "center",
    position: { x: 50, y: 50 },
    size: { width: 300, height: 30 }
  }),

  text: (id) => ({
    id,
    type: "text",
    content: "Text",
    fontSize: 16,
    color: "#333",
    alignment: "center",
    position: { x: 50, y: 140 },
    size: { width: 300, height: 25 }
  }),

  button: (id) => ({
    id,
    type: "button",
    text: "Button",
    backgroundColor: "#4f46e5",
    textColor: "#fff",
    borderRadius: 8,
    position: { x: 146, y: 220 },
    size: { width: 107, height: 48 }
  }),

  image: (id) => ({
    id,
    type: "image",
    url: "",
    altText: "Image",
    position: { x: 125, y: 280 },
    size: { width: 150, height: 120 },
  }),

  divider: (id) => ({
    id,
    type: "divider",
    position: {
      x: 90,
      y: 200,
    },
    size: {
      width: 220,
      height: 1,
    },
  }),
};

export const useTemplateStore = defineStore("template", {
  state: (): State => ({
    elements: [],
    selectedElementId: null,
    templateName: "Untitled Template",
    templateId: null,
  }),

  getters: {
    selectedElement(state): TemplateElement | undefined {
      return state.elements.find(
        (element) => element.id === state.selectedElementId
      );
    },
  },

  actions: {
    addElement(
      type: ElementType,
      position?: {
        x: number;
        y: number;
      }
    ) {
      const id = crypto.randomUUID();
      const element = createElementMap[type](id);

      if (position) {
        element.position = position;
      } else {
        const lastElement =
          this.elements[this.elements.length - 1];

        if (lastElement) {
          element.position.y =
            lastElement.position.y +
            lastElement.size.height +
            24;
        }
      }

      this.elements.push(element);

      this.selectedElementId = element.id;
    },

    selectElement(id: string) {
      this.selectedElementId = id;
    },

    removeElement(id: string) {
      this.elements = this.elements.filter(
        (element) => element.id !== id
      );

      if (this.selectedElementId === id) {
        this.selectedElementId = null;
      }
    },

    clearElement() {
      this.selectedElementId = null;
    }
  },
});