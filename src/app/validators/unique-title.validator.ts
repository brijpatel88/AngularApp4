// src/app/validators/unique-title.validator.ts

import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import {  of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EventService } from '../services/event.service';
import { EventModel } from '../models/event.model';

// Async Validator that checks whether an event title already exists.
export function uniqueTitleValidator(eventService: EventService): AsyncValidatorFn {
  return (control: AbstractControl) => {
    const title = control.value?.trim();

    if (!title) {
      return of(null); // Don't validate if the title is empty
    }

     return eventService.checkTitleExists(title).pipe(
      map((exists: boolean): ValidationErrors | null =>
        exists ? { titleTaken: true } : null
      ),
      catchError(() => of(null)) // In case of error, consider the title as valid to avoid blocking the user
    );
  };
}