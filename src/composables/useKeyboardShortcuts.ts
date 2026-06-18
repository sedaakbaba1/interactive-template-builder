import {
    onMounted,
    onUnmounted,
} from "vue";

import { useTemplateStore } from "../stores/templateStore";

const NUDGE_AMOUNT = 5;

const KEY_MOVEMENTS = {
    ArrowLeft: {
        x: -NUDGE_AMOUNT,
        y: 0,
    },
    ArrowRight: {
        x: NUDGE_AMOUNT,
        y: 0,
    },
    ArrowUp: {
        x: 0,
        y: -NUDGE_AMOUNT,
    },
    ArrowDown: {
        x: 0,
        y: NUDGE_AMOUNT,
    },
} as const;

export const useKeyboardShortcuts = () => {
    const store = useTemplateStore();

    const handleKeyDown = (
        event: KeyboardEvent
    ) => {
        const target =
            event.target as HTMLElement;

        if (
            target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement ||
            target.isContentEditable
        ) {
            return;
        }

        const selected =
            store.selectedElement;

        if (!selected) {
            return;
        }

        if (
            ["Delete", "Backspace"].includes(
                event.key
            )
        ) {
            store.removeElement(
                selected.id
            );

            return;
        }

        const movement =
            KEY_MOVEMENTS[
            event.key as keyof typeof KEY_MOVEMENTS
            ];

        if (!movement) {
            return;
        }

        selected.position.x +=
            movement.x;

        selected.position.y +=
            movement.y;
    };

    onMounted(() => {
        document.addEventListener(
            "keydown",
            handleKeyDown
        );
    });

    onUnmounted(() => {
        document.removeEventListener(
            "keydown",
            handleKeyDown
        );
    });
};