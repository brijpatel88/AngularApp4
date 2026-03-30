// src/app/components/rsvp-form/rsvp-form.component.ts

import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { EventModel } from '../../models/event.model';
import { EventService } from '../../services/event.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-rsvp-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './rsvp-form.component.html',
  styleUrl: './rsvp-form.component.css'
})

// Component for the RSVP form, allowing users to submit their attendance for events with validation and feedback.
export class RsvpFormComponent {
  @Input() events: EventModel[] = [];

  private eventService = inject(EventService);
  private snackBar = inject(MatSnackBar);

  // Template-driven form model.
  rsvpData = {
    name: '',
    email: '',
    eventTitle: '',
    message: ''
  };

  isSubmitting = false;
  // Method to handle form submission, including validation and interaction with the EventService.
  onSubmit(form: NgForm): void {
    if (form.invalid) {
      this.snackBar.open('Please complete the RSVP form correctly.', 'Close', {
        duration: 3000
      });
      return;
    }

    this.isSubmitting = true;

    this.eventService.submitRsvp(this.rsvpData).subscribe({
      next: (response) => {
        this.snackBar.open(response.message, 'Close', {
          duration: 3000
        });

        form.resetForm();
        this.isSubmitting = false;
      },
      error: (error) => {
        this.snackBar.open(error.message || 'Unable to send RSVP.', 'Close', {
          duration: 3500
        });
        this.isSubmitting = false;
      }
    });
  }
}