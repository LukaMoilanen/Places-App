import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import '../styles.css';
import { devLogin, getPlaces, updatePlace } from './api';
import type { Place } from '../types';
import { PlacesView } from './components/PlacesView';

const App = () => {
    const [places, setPlaces] = useState<Place[]>([]);

    useEffect(() => {
        getPlaces()
            .then(setPlaces)
            .catch((err) => console.error(err));
        devLogin().catch((err) => console.error('Dev login failed:', err)); // TEMPORARY
    }, []);

    const handleSave = async (place: Place) => {
        const saved = await updatePlace(place);
        setPlaces((prev) => prev.map((p) => (p.ID === saved.ID ? saved : p)));
    };

    return <PlacesView places={places} onSave={handleSave} />;
};

export default App;
