import { createPinia, setActivePinia } from "pinia";
import { useTemplateStore } from "./templateStore";
import {
    describe,
    beforeEach,
    it,
    expect,
} from "@jest/globals";

describe(
    "templateStore",
    () => {
        beforeEach(() => {
            setActivePinia(
                createPinia()
            );
        });

        it(
            "should add a new element and select it",
            () => {
                const store =
                    useTemplateStore();

                store.addElement(
                    "heading"
                );

                expect(
                    store.elements
                ).toHaveLength(1);

                expect(
                    store.elements[0].type
                ).toBe("heading");

                expect(
                    store.selectedElementId
                ).toBe(
                    store.elements[0].id
                );
            }
        );

        it(
            "should remove selected element and clear selection",
            () => {
                const store =
                    useTemplateStore();

                store.addElement(
                    "button"
                );

                const id =
                    store.elements[0].id;

                store.removeElement(id);

                expect(
                    store.elements
                ).toHaveLength(0);

                expect(
                    store.selectedElementId
                ).toBeNull();
            }
        );
    }
);