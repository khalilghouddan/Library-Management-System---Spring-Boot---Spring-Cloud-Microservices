export interface Emprunt {
    id: number;
    dateEmprunt: string;
    dateRetourPrevu: string;
    dateRetourEffectif?: string;
    bookId: number;
    clientId: number;
}
