import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {

    public formError: string = '';

    credentials = {
        name: '',
        email: '',
        password: ''
    };

    constructor(
        private router: Router,
        private authenticationService: AuthenticationService
    ) { }

    public onLoginSubmit(): void {
        this.formError = '';

        if (!this.credentials.email || !this.credentials.password) {
            this.formError = 'Email and password are required.';
        } else {
            this.doLogin();
        }
    }

    private doLogin(): void {
        const user: User = {
            name: this.credentials.name,
            email: this.credentials.email
        };

        this.authenticationService
            .login(user, this.credentials.password)
            .subscribe({
                next: () => {
                    this.credentials.password = '';
                    this.router.navigate(['/']);
                },
                error: (error) => {
                    this.formError = error.status === 401
                        ? 'Invalid email or password.'
                        : 'Unable to log in. Please try again.';
                    this.credentials.password = '';
                }
            });
    }
}