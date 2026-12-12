import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import '../styles.css';
import { getPlaces, updatePlace } from './api';
import type { Place } from '../types';
import { PlacesView } from './components/PlacesView';

const App = () => {
    const [places, setPlaces] = useState<Place[]>([]);

    useEffect(() => {
        getPlaces()
            .then(setPlaces)
            .catch((err) => console.error(err));
    }, []);

    const handleSave = async (place: Place) => {
        const saved = await updatePlace(place);
        setPlaces((prev) => prev.map((p) => (p.ID === saved.ID ? saved : p)));
    };

    return <PlacesView places={places} onSave={handleSave} />;
};

export default App;
