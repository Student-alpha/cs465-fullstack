import { AuthenticationService } from '../services/authentication.service';
import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent implements OnInit {

  @Input('trip') trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(
    private router: Router,
    private tripDataService: TripDataService,
    private authenticationService: AuthenticationService
) { }
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
    }
  ngOnInit(): void {}

  // Navigate to the selected trip's edit form
  public editTrip(trip: Trip): void {
    this.router.navigate(['/edit-trip', trip.code]);
  }

  // Delete the selected trip
  public deleteTrip(trip: Trip): void {

    if (!confirm(`Are you sure you want to delete ${trip.name}?`)) {
      return;
    }

    this.tripDataService.deleteTrip(trip.code).subscribe({
      next: (response) => {
        console.log(response.message);
        this.tripDeleted.emit(trip.code);
      },
      error: (error) => {
        console.error('Unable to delete trip:', error);
        alert('Unable to delete trip.');
      }
    });
  }
}