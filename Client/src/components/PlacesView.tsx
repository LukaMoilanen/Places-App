import { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import type { Place } from '../../types';
import { PlaceMarker } from './PlaceMarker';
import { MapFocus } from './MapFocus';
import { PlacesList } from './PlacesList';
import { LoginForm } from './LoginForm';

type PlacesViewProps = {
    places: Place[];
    onSave: (place: Place) => Promise<void>;
};

export function PlacesView({ places, onSave }: PlacesViewProps) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const selectedPlace = places.find((p) => p.ID === selectedId) ?? null;

    return (
        <div className="layout">
            <div className="sidebar">
                <div className="sidebar-header">
                    <LoginForm />
                </div>
                <PlacesList
                    places={places}
                    selectedId={selectedId}
                    setSelectedId={setSelectedId}
                />
            </div>
            <MapContainer className="map" center={[62.59, 29.77]} zoom={13}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {places.map((p) => (
                    <PlaceMarker
                        key={p.ID}
                        place={p}
                        isSelected={p.ID === selectedId}
                        onSelect={setSelectedId}
                        onSave={onSave}
                    />
                ))}
                <MapFocus selectedPlace={selectedPlace} />
            </MapContainer>
        </div>
    );
}
