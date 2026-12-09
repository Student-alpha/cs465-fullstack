import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {

  trips: Trip[] = [];
  message: string = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private authenticationService: AuthenticationService
) { }
   
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  private getTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;

        if (value.length > 0) {
          this.message = `There are ${value.length} trips available.`;
        } else {
          this.message = 'No trips were retrieved from the database.';
        }

        console.log(this.message);
      },
      error: (error) => {
        this.message = 'Unable to retrieve trips.';
        console.error(this.message, error);
      }
    });
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }
   // Refresh the trip listing after successful deletion
  public onTripDeleted(tripCode: string): void {
    console.log('Deleted trip:', tripCode);
    this.getTrips();
  }
  ngOnInit(): void {
    this.getTrips();
  }
}