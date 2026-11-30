import type { Place } from '../types';

const BASE = import.meta.env.VITE_SERVER_URL + '/api';

const request = async <T,>(path: string): Promise<T> => {
    const res = await fetch(BASE + path);
    if (!res.ok) {
        throw new Error('Request failed');
    }
    return res.json();
};

export const getPlaces = () => request<Place[]>('/places');