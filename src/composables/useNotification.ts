import { ref } from "vue";

export const useNotification = () => {
    const message = ref("");
    const messageType = ref<"success" | "error" | null>(null);

    const showMessage = (
        type: "success" | "error",
        text: string
    ) => {
        message.value = text;
        messageType.value = type;

        setTimeout(() => {
            message.value = "";
            messageType.value = null;
        }, 2000);
    };

    return {
        message,
        messageType,
        showMessage,
    };
};