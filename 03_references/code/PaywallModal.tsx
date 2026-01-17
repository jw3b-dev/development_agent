/**
 * PaywallModal.tsx
 * Reference Component for Chapter 14
 */
import React from 'react';
import { useUnlock } from './useUnlock';

export const PaywallModal = () => {
    const { status, checkout } = useUnlock();

    if (status === 'unlocked') return null;

    return (
        <div className="fixed inset-0 backdrop-blur-md bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-[var(--glass-bg)] border border-[var(--glass-border)] p-8 rounded-xl max-w-md text-center">
                <h2 className="text-2xl font-bold mb-4 text-[var(--neon-cyan)]">
                    Premium Content Locked
                </h2>
                <p className="mb-6 text-gray-300">
                    You must hold a valid Membership NFT to view this page.
                </p>
                <button
                    onClick={checkout}
                    className="px-6 py-3 bg-[var(--neon-purple)] rounded-lg font-bold hover:opacity-90 transition-all"
                >
                    Unlock Access (0.01 ETH)
                </button>
            </div>
        </div>
    );
};
