import { useRef, useEffect } from 'react';
import type { Place } from '../../types';

type PlacesListProps = {
    places: Place[];
    selectedId: number | null;
    setSelectedId: (id: number | null) => void;
};

export function PlacesList({ places, selectedId, setSelectedId }: PlacesListProps) {
    const itemRefs = useRef<Map<number, HTMLLIElement>>(new Map());
    const skipNextScrollRef = useRef(false);

    const scrollToItem = (id: number) => {
        itemRefs.current.get(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });
    };

    useEffect(() => {
        if (selectedId == null) return;
        if (skipNextScrollRef.current) {
            skipNextScrollRef.current = false;
            return;
        }
        scrollToItem(selectedId);
    }, [selectedId]);

    const handleSelectFromList = (id: number) => {
        if (id === selectedId) {
            skipNextScrollRef.current = false;
            return;
        }
        
        skipNextScrollRef.current = true;
        setSelectedId(id);
    };

    return (
        <ul className="place-list">
            {places.map((p) => (
                <li
                    key={p.ID}
                    onClick={() => handleSelectFromList(p.ID)}
                    className={p.ID === selectedId ? 'selected' : ''}
                    ref={(node) => {
                        if (node) itemRefs.current.set(p.ID, node);
                        else itemRefs.current.delete(p.ID);
                    }}
                >
                    {p.Name} ({p.Latitude.toFixed(4)},{' '}
                    {p.Longitude.toFixed(4)})
                </li>
            ))}
        </ul>
    );
}