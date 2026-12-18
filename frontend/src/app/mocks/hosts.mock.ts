import { Host } from '../models/host';

export const MOCK_HOSTS: Host[] = [
    {
        id: 1,
        name: 'srv-web-01',
        address: '192.168.1.10',
        port: 22,
        groupId: 1,
        labels: ['Rocky Linux 9', 'Production'],
        bastionId: null,
        status: 'online'
    },
    {
        id: 2,
        name: 'srv-web-02',
        address: '192.168.1.11',
        port: 22,
        groupId: 1,
        labels: ['Rocky Linux 8', 'Test'],
        bastionId: null,
        status: 'offline'
    },
    {
        id: 3,
        name: 'srv-db-01',
        address: '192.168.1.20',
        port: 22,
        groupId: 2,
        labels: ['Rocky Linux 9', 'Production'],
        bastionId: 1,
        status: 'online'
    },
    {
        id: 4,
        name: 'caisse-01',
        address: '192.168.1.30',
        port: 22,
        groupId: 3,
        labels: ['Ubuntu', 'Test'],
        bastionId: 2,
        status: 'unknown'
    },
    {
        id: 5,
        name: 'srv-backup-01',
        address: '192.168.1.40',
        port: 2222,
        groupId: 4,
        labels: ['Debian 12', 'Production'],
        bastionId: null,
        status: 'online'
    }
];