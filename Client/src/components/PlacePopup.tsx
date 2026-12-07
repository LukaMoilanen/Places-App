import { useEffect, useState, useRef } from 'react';
import { Popup } from 'react-leaflet';
import type { Place } from '../../types';

type PlacePopupProps = {
    place: Place;
    onClose: () => void;
};

export function PlacePopup({ place, onClose }: PlacePopupProps) {
    const [isEditing, setIsEditing] = useState(false);
    const popupRef = useRef<LeafletPopup | null>(null);

    return (

        <Popup className={isEditing ? 'place-popup--editing' : 'place-popup--view'} ref={popupRef}>
            {place.Name}
        </Popup>
    );
}