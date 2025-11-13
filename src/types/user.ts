export interface User {
    id: number;
    name: string;
    age: number;
    favorites: string[];
    amount: number;
    weight: number;
}

export interface FilteredUser {
    id: number;
    name: string;
    favorites: string[];
}