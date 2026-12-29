import { useCallback, useState } from 'react';
import { ApiError, verifyAdminPin } from '../lib/api';

const SESSION_KEY = 'create-wiki-admin-pin';

function readStoredPin(): string | null {
  try {
    return window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function useAdminAuth() {
  const [pin, setPin] = useState<string | null>(readStoredPin);
  const [verifying, setVerifying] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const isUnlocked = Boolean(pin);

  const unlock = useCallback(async (candidatePin: string): Promise<boolean> => {
    const trimmed = candidatePin.trim();
    if (!trimmed) {
      setAuthError('Please enter a PIN');
      return false;
    }
    setVerifying(true);
    setAuthError(null);
    try {
      const valid = await verifyAdminPin(trimmed);
      if (valid) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, trimmed);
        } catch {
          // ignore sessionStorage failure
        }
        setPin(trimmed);
        return true;
      }
      setAuthError('INVALID_PIN');
      return false;
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAuthError('INVALID_PIN');
      } else {
        setAuthError(err instanceof Error ? err.message : 'Verification failed');
      }
      return false;
    } finally {
      setVerifying(false);
    }
  }, []);

  const lock = useCallback(() => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setPin(null);
    setAuthError(null);
  }, []);

  const handleAuthError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) {
        lock();
        setAuthError('Session expired or PIN rejected. Please unlock again.');
        return true;
      }
      return false;
    },
    [lock]
  );

  return {
    pin,
    isUnlocked,
    verifying,
    authError,
    unlock,
    lock,
    handleAuthError,
  };
}
