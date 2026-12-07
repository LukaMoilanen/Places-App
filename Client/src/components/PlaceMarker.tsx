import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Marker } from 'react-leaflet';
import type { Place } from '../../types';
import { PlacePopup } from './PlacePopup';

const normalIcon = L.divIcon({
    className: 'place-marker',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
});

const selectedIcon = L.divIcon({
    className: 'place-marker place-marker-selected',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
});

type PlaceMarkerProps = {
    place: Place;
    isSelected: boolean;
    onSelect: (id: number) => void;
    onSave: (place: Place) => Promise<void>;
};

export function PlaceMarker({ place, isSelected, onSelect, onSave }: PlaceMarkerProps) {
    const markerRef = useRef<L.Marker | null>(null);

    useEffect(() => {
        const marker = markerRef.current;
        if (!marker) return;

        if (isSelected) {
            marker.openPopup();
        } else {
            marker.closePopup();
        }
    }, [isSelected]);

    return (
        <Marker
            position={[place.Latitude, place.Longitude]}
            icon={isSelected ? selectedIcon : normalIcon}
            zIndexOffset={isSelected ? 1000 : 0}
            ref={markerRef}
            eventHandlers={{ click: () => onSelect(place.ID) }}
        >
            <PlacePopup place={place} onSave={onSave} />
        </Marker>
    );
}
