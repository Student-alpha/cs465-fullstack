import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthenticationService {

    constructor(
        @Inject(BROWSER_STORAGE) private storage: Storage,
        private tripDataService: TripDataService
    ) { }

    authResp: AuthResponse = new AuthResponse();

    // Retrieve the JWT from browser storage
    public getToken(): string {
        return this.storage.getItem('travlr-token') ?? '';
      }

    // Save the JWT to browser storage
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
      }

// Remove the JWT when logging out
public logout(): void {
    this.storage.removeItem('travlr-token');
}
// Check whether a token exists and has not expired
public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
        return false;
    }

    try {
        const parts = token.split('.');

        if (parts.length !== 3) {
            return false;
        }

        const base64 = parts[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const payload = JSON.parse(atob(base64));

        return typeof payload.exp === 'number'
            && payload.exp > Date.now() / 1000;
    } catch (error) {
        return false;
    }
}
// Retrieve the currently authenticated user
public getCurrentUser(): User {
    if (!this.isLoggedIn()) {
        return new User();
    }

    const token = this.getToken();

    const base64 = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

    const { email, name } = JSON.parse(atob(base64));

    return { email, name } as User;
}
// Authenticate the user and store the returned JWT
public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, passwd).pipe(
        tap((response: AuthResponse) => {
            this.authResp = response;
            this.saveToken(response.token);
        })
    );
}
// Register a new user and store the returned JWT
public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, passwd).pipe(
        tap((response: AuthResponse) => {
            this.authResp = response;
            this.saveToken(response.token);
        })
    );
}
}