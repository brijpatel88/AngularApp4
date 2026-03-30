// src/app/app.ts

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService } from './services/event.service';
import { EventModel } from './models/event.model';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CreateEventComponent } from './components/create-event/create-event.component';
import { EventListComponent } from './components/event-list/event-list.component';
import { RsvpFormComponent } from './components/rsvp-form/rsvp-form.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,               // Angular common directives
    NavbarComponent,            // Navigation bar component
    CreateEventComponent,       // Component for creating new events
    EventListComponent,         // Component for displaying event list
    RsvpFormComponent,          // Component for RSVP form
    MatSnackBarModule,          // Material snack bar module
    MatProgressSpinnerModule,   // Material progress spinner module
    MatTabsModule               // Material tabs module
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private eventService = inject(EventService); // Injecting the EventService to manage event data
  private snackBar = inject(MatSnackBar);     // Injecting MatSnackBar for displaying notifications

  events: EventModel[] = [];                  // Array to hold the list of events
  loading = false;                            // Flag to indicate if events are being loaded  
  // Lifecycle hook that runs after the component has been initialized
  ngOnInit(): void {
    this.loadEvents();
  }
  // Method to load events from the EventService
  loadEvents(): void {
    this.loading = true;

    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Could not load events.', 'Close', {
          duration: 3000
        });
        this.loading = false;
      }
    });
  }
}