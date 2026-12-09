import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
    providedIn: 'root'
})
export class TripDataService {

    private baseUrl = 'http://localhost:3000/api';
    private apiUrl = `${this.baseUrl}/trips`;

    constructor(private http: HttpClient) { }

    public getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.apiUrl);
    }

    public addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.apiUrl, trip);
    }

    public getTrip(tripCode: string): Observable<Trip[]> {
        return this.http.get<Trip[]>(`${this.apiUrl}/${tripCode}`);
    }

    public updateTrip(tripCode: string, trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(`${this.apiUrl}/${tripCode}`, trip);
    }

    public deleteTrip(tripCode: string): Observable<{message: string; trip: Trip}> {
        return this.http.delete<{message: string; trip: Trip}>(
            `${this.apiUrl}/${tripCode}`
        );
    }

    public login(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('login', user, passwd);
    }

    public register(user: User, passwd: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('register', user, passwd);
    }

    private handleAuthAPICall(
        endpoint: string,
        user: User,
        passwd: string
    ): Observable<AuthResponse> {

        const formData = {
            name: user.name,
            email: user.email,
            password: passwd
        };

        return this.http.post<AuthResponse>(
            `${this.baseUrl}/${endpoint}`,
            formData
        );
    }
}