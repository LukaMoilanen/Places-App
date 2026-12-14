const STORED_DECIMALS = 6;
const DISPLAYED_DECIMALS = 4;

export const roundCoord = (value: number) =>
    Number(value.toFixed(STORED_DECIMALS));

export const formatCoord = (value: number) =>
    value.toFixed(DISPLAYED_DECIMALS);

export const formatPosition = (lat: number, lng: number) =>
    ${ formatCoord(lat)}, ${ formatCoord(lng) };