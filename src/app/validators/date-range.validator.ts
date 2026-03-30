// src/app/validators/date-range.validator.ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Custom validator to make sure end time is after start time
export function dateRangeValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const startTime = control.get('startTime')?.value;
    const endTime = control.get('endTime')?.value;

    if (!startTime || !endTime) {
      return null; // Don't validate if either field is empty
    }

    return startTime < endTime ? null : { dateRangeInvalid: true };
  };
}