import type { TemplateElement } from "../types/template";

const MIN_SIZE = {
    width: 50,
    height: 30,
};

export const useElementInteraction = (
    element: TemplateElement
) => {
    const createMouseInteraction = (
        onMove: (event: MouseEvent) => void
    ) => {
        const handleMouseUp = () => {
            window.removeEventListener(
                "mousemove",
                onMove
            );

            window.removeEventListener(
                "mouseup",
                handleMouseUp
            );
        };

        window.addEventListener(
            "mousemove",
            onMove
        );

        window.addEventListener(
            "mouseup",
            handleMouseUp
        );
    };

    const startDrag = (
        event: MouseEvent
    ) => {
        const startX = event.clientX;
        const startY = event.clientY;

        const initialX = element.position.x;
        const initialY = element.position.y;

        const PADDING = 5;
        const CANVAS_WIDTH = 400;
        const CANVAS_HEIGHT = 500;

        createMouseInteraction(
            (moveEvent: MouseEvent) => {
                const newX =
                    initialX +
                    (moveEvent.clientX - startX);

                const newY =
                    initialY +
                    (moveEvent.clientY - startY);

                element.position.x =
                    Math.max(
                        PADDING,
                        Math.min(
                            newX,
                            CANVAS_WIDTH - (element.size.width + PADDING)
                        )
                    );

                element.position.y =
                    Math.max(
                        PADDING,
                        Math.min(
                            newY,
                            CANVAS_HEIGHT - (element.size.height + PADDING)
                        )
                    );
            }
        );
    };

    const startResize = (
        event: MouseEvent
    ) => {
        const startX = event.clientX;
        const startY = event.clientY;

        const initialWidth =
            element.size.width;

        const initialHeight =
            element.size.height;

        createMouseInteraction(
            (moveEvent: MouseEvent) => {
                element.size.width = Math.max(
                    MIN_SIZE.width,
                    initialWidth +
                    (moveEvent.clientX - startX)
                );

                element.size.height = Math.max(
                    MIN_SIZE.height,
                    initialHeight +
                    (moveEvent.clientY - startY)
                );
            }
        );
    };

    return {
        startDrag,
        startResize,
    };
};