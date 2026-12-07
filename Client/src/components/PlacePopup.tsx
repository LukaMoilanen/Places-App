import { useState, type SubmitEvent, type MouseEvent } from 'react';
import { Popup } from 'react-leaflet';
import type { Place } from '../../types';

type PlacePopupProps = {
    place: Place;
    onSave: (place: Place) => Promise<void>;
};

export function PlacePopup({ place, onSave }: PlacePopupProps) {
    const [draftName, setDraftName] = useState(place.Name);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleEditClick = (e: MouseEvent) => {
        e.stopPropagation();
        setDraftName(place.Name);
        setIsEditing(true);
    };

    const stopEditing = () => {
        setError(null);
        setIsEditing(false);
    };

    const handleCancel = (e: MouseEvent) => {
        e.stopPropagation();
        stopEditing();
    };

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        const name = draftName.trim();
        if (!name) {
            setError('Name cannot be empty');
            return;
        }
        setIsSaving(true);
        setError(null);
        try {
            await onSave({ ...place, Name: name });
            setIsEditing(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Saving failed');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Popup eventHandlers={{ remove: stopEditing }}>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <input
                        value={draftName}
                        disabled={isSaving}
                        onChange={(e) => setDraftName(e.target.value)}
                    />
                    {error && <p role="alert">{error}</p>}
                    <button type="submit" disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={isSaving}
                    >
                        Cancel
                    </button>
                </form>
            ) : (
                <div>
                    <p>{place.Name}</p>
                    <p>{place.Latitude}, {place.Longitude}</p>
                    <button onClick={handleEditClick}>Edit</button>
                </div>
            )}
        </Popup>
    );
}