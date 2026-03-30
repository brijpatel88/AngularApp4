// src/app/models/event.model.ts
// This model defines the shape of one event in the app.
export interface EventModel {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  organizerEmail: string;
  description: string;
  attendees?: number;
}