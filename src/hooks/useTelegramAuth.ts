import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  initData: string;
}

interface TelegramWindow extends Window {
  Telegram?: {
    WebApp?: TelegramWebApp;
  };
}

export function useTelegramAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    const authenticate = async () => {
      try {
        const tgWindow = window as TelegramWindow;
        if (typeof window === 'undefined' || !tgWindow.Telegram || !tgWindow.Telegram.WebApp) {
          throw new Error("Please open this app inside Telegram.");
        }

        const WebApp = tgWindow.Telegram.WebApp;
        WebApp.ready();
        WebApp.expand();

        const initData = WebApp.initData;
        if (!initData) {
          throw new Error("Please open this app inside Telegram.");
        }

        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';

        const response = await fetch(`${supabaseUrl}/functions/v1/telegram-auth`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ initData }),
        });

        if (!response.ok) {
          throw new Error("Authentication failed.");
        }

        const data = await response.json();
        const { access_token, refresh_token, user: authUser } = data;

        const { error: sessionError } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        });

        if (sessionError) {
          throw sessionError;
        }

        setUser(authUser);
        setIsAuthenticated(true);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    authenticate();
  }, []);

  return { isLoading, isAuthenticated, error, user };
}
