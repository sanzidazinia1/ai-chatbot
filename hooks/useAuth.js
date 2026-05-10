import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';

const TOKEN_KEY = 'admin-token';

export function useAuth() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check stored token on mount
    useEffect(() => {
        const token = localStorage.getItem(TOKEN_KEY);
        if (!token) {
            setLoading(false);
            return;
        }

        fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then(res => (res.ok ? res.json() : Promise.reject()))
            .then(data => setUser(data))
            .catch(() => localStorage.removeItem(TOKEN_KEY))
            .finally(() => setLoading(false));
    }, []);

    const login = useCallback(async (email, password) => {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || 'Login failed');
        }

        const data = await res.json();
        localStorage.setItem(TOKEN_KEY, data.token);
        setUser(data.user);
        return data.user;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
        router?.push('/admin/login');
    }, [router]);

    const getToken = useCallback(() => localStorage.getItem(TOKEN_KEY), []);

    // Helper for authenticated API calls
    const authFetch = useCallback(async (url, options = {}) => {
        const token = localStorage.getItem(TOKEN_KEY);
        return fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
                ...options.headers,
            },
        });
    }, []);

    return { user, loading, login, logout, getToken, authFetch, isAuthenticated: !!user };
}
