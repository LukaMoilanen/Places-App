import type { Place, LoginResponse } from '../types';

const BASE = import.meta.env.VITE_SERVER_URL + '/api';

let token: string | null = null;

const request = async <T>(
    path: string,
    options: RequestInit = {},
): Promise<T> => {
    const headers = new Headers(options.headers);
    if (options.body) {
        headers.set('Content-Type', 'application/json');
    }
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const res = await fetch(BASE + path, { ...options, headers });
    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
    }
    return res.json();
};

export const userLogin = async (name: string, password: string) => {
    const user = await request<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify({ name, password }),
    });
    token = user.Token;
    return user;
};

export const getPlaces = () => request<Place[]>('/places');

export const updatePlace = (place: Place) =>
    request<Place>(`/places/${place.ID}`, {
        method: 'PUT',
        body: JSON.stringify(place),
    });

export const clearToken = () => {
    token = null;
};