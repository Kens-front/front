<template>
    <div class="page">
        <div>
            <h1>Чаты</h1>
        </div>
        <el-scrollbar class="list">

                            <!-- <el-card v-for="chat of chatStore.chats" class="card">
                <div class="chat">
                    <span>{{ chat.companionName }}</span>
                    <span v-if="chat.lastMessageText || chat.lastMessageText === null">{{ getMessageText(chat) }}</span>
                </div>

                <RouterLink class="link" :to="`/chats/${chat.id}`"/>
            </el-card> -->

            <ChatItem 
                v-for="chat of chatStore.chats"
                :key="chat.id"
                :chat="{...chat, lastMessage: getMessageText(chat)}"
                @select="openChatPage($event.chat)"
            />
        </el-scrollbar>
    </div>
</template>

<script lang="ts" setup>
import { useChatStore } from '@/features/chats/api/store';
import type { IChat } from '@/features/chats/api/types';
import { BaseContainer, ChatItem } from '@mobilon-dev/chotto';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
 
const router = useRouter();
const chatStore = useChatStore();

function getMessageText(chat: IChat) {
    if (!chat.lastMessage) {
        return 'В этом чате ещё нет сообщений'
    }

    return chat.lastMessage;
}

function openChatPage(chat: any) {
    router.push(`/chats/${chat.id}`)
}
onMounted(() => {
    try {
        chatStore.getAll();
    } catch {

    }
})
</script>
<style lang="scss" scoped>
.card {
    position: relative;
}
.chat {
    display: grid;
    row-gap: .4rem;
}
.page {
    display: grid;
    grid-template-rows: max-content 1fr;
    row-gap: 1rem;
    height: 100%;
}

.link {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}
.list {
 
}
</style>