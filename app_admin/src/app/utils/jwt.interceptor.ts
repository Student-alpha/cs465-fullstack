import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthenticationService } from '../services/authentication.service';

export const jwtInterceptor: HttpInterceptorFn = (request, next) => {

    const authenticationService = inject(AuthenticationService);

    const isTravlrAPI = request.url.startsWith(
        'http://localhost:3000/api/'
    );

    const isAuthAPI =
        request.url.endsWith('/login') ||
        request.url.endsWith('/register');

    if (isTravlrAPI && !isAuthAPI &&
        authenticationService.isLoggedIn()) {

        const token = authenticationService.getToken();

        const authRequest = request.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });

        return next(authRequest);
    }

    return next(request);
};