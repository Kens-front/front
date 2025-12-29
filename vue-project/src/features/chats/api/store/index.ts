import { defineStore } from "pinia";
import { ref } from "vue";
import type { IChat } from "../types";
import { chatApi } from "..";


export const useChatStore = defineStore('chat', () => {
    const chats = ref<IChat[]>([])


    async function getAll() {
        const {data} = await chatApi.get();

        chats.value = data;
    }

    return {
        chats, 
        getAll,
    }
})