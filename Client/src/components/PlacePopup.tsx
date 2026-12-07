import { useEffect, useState, useRef, type FormEvent } from 'react';
import { Popup } from 'react-leaflet';
import type { Place } from '../../types';
import type { Popup as LeafletPopup } from 'leaflet';

type PlacePopupProps = {
    place: Place;
    onSave: (place: Place) => void;
};

export function PlacePopup({ place, onSave }: PlacePopupProps) {
    const popupRef = useRef<LeafletPopup | null>(null);
    const [draftPlace, setDraftPlace] = useState<Place>(place);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        popupRef.current?.update();
    }, [isEditing]);

    const handleEditClick = () => {
        setDraftPlace(place);
        setIsEditing(true);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await onSave(draftPlace);
            setIsEditing(false);
        } catch {}
    };

    return (
        <Popup ref={popupRef}>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <input
                        value={draftPlace.Name}
                        onChange={(e) =>
                            setDraftPlace({
                                ...draftPlace,
                                Name: e.target.value,
                            })
                        }
                    />
                    <button type="submit">Save</button>
                </form>
            ) : (
                <div>
                    <p>{place.Name}</p>
                    <button onClick={handleEditClick}>Edit</button>
                </div>
            )}
        </Popup>
    );
}
