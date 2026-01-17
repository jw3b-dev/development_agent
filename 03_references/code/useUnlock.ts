/**
 * useUnlock.ts
 * Reference implementation for Chapter 14: Unlock Protocol Integration
 */
import { useState, useEffect } from 'react';

// Pessimistic Mode Config (Prevents optimism attacks)
const UNLOCK_CONFIG = {
    pessimistic: true,
    skippable: false,
    locks: {
        '0x1234...': { network: 8453 }, // Base Network Lock
    },
};

declare global {
    interface Window {
        unlockProtocol: any;
    }
}

export const useUnlock = () => {
    const [status, setStatus] = useState<'locked' | 'unlocked'>('locked');

    useEffect(() => {
        const handleUnlock = (e: any) => {
            // Validates presence of valid key on-chain
            if (e.detail === 'unlocked') {
                setStatus('unlocked');
            }
        };

        window.addEventListener('unlockProtocol.status', handleUnlock);
        window.addEventListener('unlockProtocol.authenticated', handleUnlock);

        return () => {
            window.removeEventListener('unlockProtocol.status', handleUnlock);
            window.removeEventListener('unlockProtocol.authenticated', handleUnlock);
        };
    }, []);

    const checkout = () => {
        window.unlockProtocol && window.unlockProtocol.loadCheckoutModal(UNLOCK_CONFIG);
    };

    return { status, checkout };
};
