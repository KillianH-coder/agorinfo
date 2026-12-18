import { Component } from '@angular/core';
import type { Host } from '../models/host';
import { MOCK_HOSTS } from '../mocks/hosts.mock';

@Component({
  imports: [],
  selector: 'app-inventory',
  styleUrl: './inventory.css',
  templateUrl: './inventory.html',
})
export class Inventory {
  readonly hosts: Host[] = MOCK_HOSTS;
}