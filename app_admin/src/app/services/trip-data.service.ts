import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  // GET: Retrieve all trips
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  // POST: Add a new trip
  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.apiUrl, trip);
  }

  // GET: Retrieve a specific trip
  public getTrip(tripCode: string): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      `${this.apiUrl}/${tripCode}`
    );
  }

  // PUT: Update an existing trip
  public updateTrip(tripCode: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiUrl}/${tripCode}`, trip
    );
  }
  // DELETE: Remove an existing trip
  public deleteTrip(tripCode: string): Observable<{
    message: string;
    trip: Trip;
  }> {
    return this.http.delete<{
      message: string;
      trip: Trip;
    }>(`${this.apiUrl}/${tripCode}`);
  }
}