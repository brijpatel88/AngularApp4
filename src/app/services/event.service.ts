// src/app/services/event.service.ts
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { EventModel } from '../models/event.model';
import { delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventService {
 // In-memory event storage for this assignment.
  private events: EventModel[] = [
    {
      id: 1,
      title: 'Angular Workshop',
      category: 'Workshop',
      location: 'Toronto',
      date: '2026-04-10',
      startTime: '10:00',
      endTime: '12:00',
      organizerEmail: 'organizer@example.com',
      description: 'A practical Angular learning event with forms and Material UI.',
      attendees: 25
    },
    {
      id: 2,
      title: 'Spring Community Meetup',
      category: 'Meetup',
      location: 'Mississauga',
      date: '2026-04-15',
      startTime: '18:00',
      endTime: '20:00',
      organizerEmail: 'meetup@example.com',
      description: 'Networking and discussion for local developers.',
      attendees: 40
    }
  ];

  // Get all events. Simulates an HTTP requiest.
  getEvents(): Observable<EventModel[]> {
    return of(this.events).pipe(delay(500)); // Simulate server delay
  }

  // Add a new event. Simulates possible HTTP failure for error handling requirements.
  addEvent(event: EventModel): Observable<EventModel> {
   const shouldFail = Math.random() < 0.2; // 20% chance to fail
    if (shouldFail) {
      return throwError(() => new Error('Failed to save event. Please try again.'));
    }

    const newEvent = { 
     ...event, 
     id: Date.now(), // Simple ID generation based on timestamp
     attendees: 0, // Initialize attendees to 0
    };
    this.events = [newEvent, ...this.events]; // Add new event to the beginning of the list
    return of(newEvent).pipe(delay(700)); // Simulate server delay
  }

  // RSVP simulation. Also can fail randomly to demonstrate error handling.
   submitRsvp(data: { name: string; email: string; eventTitle: string; message: string }): Observable<any> {
    const shouldFail = Math.random() < 0.2;

    if (shouldFail) {
      return throwError(() => new Error('RSVP submission failed. Please try again.'));
    }

    return of({
      success: true,
      message: `${data.name} successfully RSVP’d for ${data.eventTitle}`
    }).pipe(delay(600));
  }

  // Used by async validator to check title uniqueness.
  checkTitleExists(title: string): Observable<boolean> {
    const exists = this.events.some(
      (event) => event.title.toLowerCase() === title.toLowerCase()
    );

    return of(exists).pipe(delay(300));
  }
}