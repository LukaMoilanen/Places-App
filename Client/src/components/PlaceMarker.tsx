import { useCallback, useEffect, useRef, useState } from 'react';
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
    const [isEditing, setIsEditing] = useState(false);
    // Where the dot was dropped while editing (not saved yet)
    const [draftPosition, setDraftPosition] = useState<{
        lat: number;
        lng: number;
    } | null>(null);

    // Leaving edit mode (Cancel, Save done, or selecting another place) throws
    // away the draft, so the dot jumps back to the saved position.
    // run the command if it gives error 403: UPDATE places SET UserID = (SELECT ID FROM users WHERE Name = 'radu'); in phpmyadmin,  whihch means it is mismatching user;
    const stopEditing = useCallback(() => {
        setIsEditing(false);
        setDraftPosition(null);
    }, []);

    useEffect(() => {
        const marker = markerRef.current;
        if (!marker) return;

        if (isSelected) {
            marker.openPopup();
        } else {
            marker.closePopup();
            stopEditing();
        }
    }, [isSelected, stopEditing]);

    const startEditing = () => setIsEditing(true);

    const handleDragEnd = () => {
        const marker = markerRef.current;
        if (!marker) return;

        const { lat, lng } = marker.getLatLng().wrap();
        setDraftPosition({
            lat: Number(lat.toFixed(6)),
            lng: Number(lng.toFixed(6)),
        });
        // Leaflet closes the popup when a drag starts; show it again so the
        // Save and Cancel buttons are available.
        marker.openPopup();
    };

    const position: [number, number] = draftPosition
        ? [draftPosition.lat, draftPosition.lng]
        : [place.Latitude, place.Longitude];

    return (
        <Marker
            position={position}
            draggable={isEditing}
            icon={isSelected ? selectedIcon : normalIcon}
            zIndexOffset={isSelected ? 1000 : 0}
            ref={markerRef}
            eventHandlers={{
                click: () => onSelect(place.ID),
                dragend: handleDragEnd,
            }}
        >
            <PlacePopup
                place={place}
                isEditing={isEditing}
                draftPosition={draftPosition}
                onStartEdit={startEditing}
                onStopEdit={stopEditing}
                onSave={onSave}
            />
        </Marker>
    );
}
