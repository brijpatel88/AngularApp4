// src/app/components/create-event/create-event.component.ts
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventService } from '../../services/event.service';
import { dateRangeValidator } from '../../validators/date-range.validator';
import { uniqueTitleValidator } from '../../validators/unique-title.validator';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './create-event.component.html',
  styleUrl: './create-event.component.css'
})

// Component for creating a new event with a detailed form and validation.
export class CreateEventComponent {
  @Output() eventCreated = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private snackBar = inject(MatSnackBar);

  categories = ['Workshop', 'Meetup', 'Conference', 'Seminar', 'Celebration'];

  // Reactive form for creating a detailed event.
  createEventForm = this.fb.group(
    {
      title: [
        '',
        [Validators.required, Validators.minLength(3)],
        [uniqueTitleValidator(this.eventService)]
      ],
      category: ['', Validators.required],
      location: ['', Validators.required],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      organizerEmail: ['', [Validators.required, Validators.email]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    },
    { validators: dateRangeValidator() }
  );

  isSubmitting = false;
  today = new Date().toISOString().split('T')[0];

  get f() {
    return this.createEventForm.controls;
  }
  // Method to handle form submission, including validation and interaction with the EventService.
  onSubmit(): void {
    if (this.createEventForm.invalid) {
      this.createEventForm.markAllAsTouched();
      this.snackBar.open('Please fix the form errors before submitting.', 'Close', {
        duration: 3000
      });
      return;
    }

    this.isSubmitting = true;

    this.eventService.addEvent(this.createEventForm.getRawValue() as any).subscribe({
      next: () => {
        this.snackBar.open('Event created successfully.', 'Close', {
          duration: 3000
        });

        this.createEventForm.reset();
        this.isSubmitting = false;
        this.eventCreated.emit();
      },
      error: (error) => {
        this.snackBar.open(error.message || 'Something went wrong while saving.', 'Close', {
          duration: 3500
        });
        this.isSubmitting = false;
      }
    });
  }
}