export interface Emprunt {
    id: number;
    dateEmprunt: string;
    dateRetourPrevu: string;
    dateRetourEffective?: string;
    bookId: number;
    clientId: number;
}
