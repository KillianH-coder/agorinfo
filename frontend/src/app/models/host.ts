export interface Host {
    id: number;
    name: string;
    address: string;
    port: number;
    groupId: number;
    labels: string[];
    bastionId: number | null;
    status: 'online' | 'offline' | 'unknown';
}