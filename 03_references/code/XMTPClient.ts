/**
 * XMTPClient.ts
 * Reference implementation for Chapter 13: XMTP Integration
 */
import { Client } from '@xmtp/xmtp-js';
import { Wallet } from 'ethers'; // Adapter for Signer

export class XMTPService {
    private client: Client | null = null;

    async initialize(signer: any) {
        // SECURITY: Use 'production' environment for Mainnet robustness
        this.client = await Client.create(signer, { env: 'production' });

        // Privacy Architecture: Do not persist keys in browser storage by default
        // Mobile Implementations should use EncryptedStorage
    }

    async sendMessage(peerAddress: string, content: string) {
        if (!this.client) throw new Error('XMTP Client not initialized');

        // Optimistic UI Pattern: Return message object immediately
        const conversation = await this.client.conversations.newConversation(peerAddress);
        await conversation.send(content);
    }

    async streamMessages(peerAddress: string, onMessage: (msg: any) => void) {
        if (!this.client) return;
        const conversation = await this.client.conversations.newConversation(peerAddress);

        // Real-time stream listening
        for await (const message of await conversation.streamMessages()) {
            onMessage(message);
        }
    }
}
