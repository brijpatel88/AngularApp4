// src/app/components/event-list/event-list.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventModel } from '../../models/event.model';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: `./event-list.component.html`,
  styleUrl: `./event-list.component.css`
})

// Component for displaying a list of events in a card format with details and styling.
export class EventListComponent {
  @Input() events: EventModel[] = [];
}