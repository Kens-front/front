// src/stores/socket.ts
import { useAuthStore } from '@/features/auth/store';
import { useMessageStore } from '@/features/messages/store';
import type { IMessage } from '@/features/messages/types';
import { defineStore } from 'pinia';
import { io, Socket } from 'socket.io-client';

interface Message {
  from: string;
  text: string;
  at: string;
}

export const useSocketStore = defineStore('socket', {
  state: () => ({
    socket: null as Socket | null,
    connected: false,
  }),

  actions: {
    connect(id: number) {
      if (this.socket) return;

      const messageStore = useMessageStore();
      const authStore = useAuthStore()

      this.socket = io('http://localhost:5000', {
        transports: ['websocket'],
        auth: {
            id,
        },
      });

      this.socket.on('connect', () => {
        this.connected = true;
        console.log('WS connected');
      });

      this.socket.on('disconnect', () => {
        this.connected = false;
        console.log('WS disconnected');
      });

      this.socket.on('message', (payload: IMessage) => {
          const id = authStore.userData.user?.id || 0
          messageStore.addMessage(id, payload)
      });

      this.socket.on('messages_read', (data) => {
        console.log('message_read', data)
      });
    },

    sendMessage(text: string) {
      if (!this.socket) return;

      this.socket.emit('message', {
        text,
      });
    },

    disconnect() {
      this.socket?.disconnect();
      this.socket = null;
      this.connected = false;
    },
  },
});
