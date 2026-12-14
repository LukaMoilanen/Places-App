import { useState, useContext, type SubmitEvent, type MouseEvent } from 'react';
import AuthContext from '../context/AuthContext';
import { Popup } from 'react-leaflet';
import type { Place } from '../../types';
import { roundCoord, formatPosition } from '../utils/format';

type PlacePopupProps = {
    place: Place;
    isEditing: boolean;
    draftPosition: { lat: number; lng: number } | null;
    onStartEdit: () => void;
    onStopEdit: () => void;
    onSave: (place: Place) => Promise<void>;
};

export function PlacePopup({
    place,
    isEditing,
    draftPosition,
    onStartEdit,
    onStopEdit,
    onSave,
}: PlacePopupProps) {
    const [draftName, setDraftName] = useState(place.Name);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const latitude = draftPosition?.lat ?? place.Latitude;
    const longitude = draftPosition?.lng ?? place.Longitude;

    const user = useContext(AuthContext)?.user;
    const isOwner = user?.ID === place.UserID;

    const handleEditClick = (e: MouseEvent) => {
        e.stopPropagation();
        setDraftName(place.Name);
        onStartEdit();
    };

    const stopEditing = () => {
        setError(null);
        onStopEdit();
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
            await onSave({
                ...place,
                Name: name,
                Latitude: roundCoord(latitude),
                Longitude: roundCoord(longitude),
            });
            onStopEdit();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Saving failed');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Popup>
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <input
                        value={draftName}
                        disabled={isSaving}
                        onChange={(e) => setDraftName(e.target.value)}
                    />
                    <p>{formatPosition(latitude, longitude)}</p>
                    <p>Drag the dot to move it.</p>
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
                    <p>{formatPosition(place.Latitude, place.Longitude)}</p>
                    {isOwner && <button onClick={handleEditClick}>Edit</button>}
                </div>
            )}
        </Popup>
    );
}
