import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  public editForm!: FormGroup;
  private tripCode = '';
  submitted = false;
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {

    // Retrieve the original trip code
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    if (!this.tripCode) {
      this.router.navigate(['/']);
      return;
    }

    // Retrieve the existing trip
    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (trips: Trip[]) => {

        if (trips.length === 0) {
          this.router.navigate(['/']);
          return;
        }

        const trip = trips[0];

        // Populate the form with existing trip data
        this.editForm = this.formBuilder.group({
          code: [trip.code, Validators.required],
          name: [trip.name, Validators.required],
          length: [trip.length, Validators.required],
          start: [trip.start.substring(0, 10), Validators.required],
          resort: [trip.resort, Validators.required],
          perPerson: [trip.perPerson, Validators.required],
          image: [trip.image, Validators.required],
          description: [trip.description, Validators.required]
        });
      },
      error: (error) => {
        this.message = 'Unable to retrieve trip.';
        console.error(this.message, error);
        this.router.navigate(['/']);
      }
    });
  }

  // Submit the updated trip
  public onSubmit(): void {

    this.submitted = true;

    if (this.editForm.invalid) {
      return;
    }

    this.tripDataService
      .updateTrip(this.tripCode, this.editForm.value)
      .subscribe({
        next: (data) => {
          console.log('Trip successfully updated:', data);
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.message = 'Unable to update trip.';
          console.error(this.message, error);
        }
      });
  }

  // Provide access to form controls
  get f() {
    return this.editForm.controls;
  }
}