# cs465-fullstack
CS-465 Full Stack Development with MEAN
## Module 7 - Authentication Setup

The application uses JSON Web Tokens (JWT) to authenticate
users and secure administrative API operations.

Before starting the application:

1. Copy `.env.example` to `.env`.
2. Generate a secure JWT secret using:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

3. Replace the placeholder JWT_SECRET value in `.env`
   with the generated secret.

The `.env` file is excluded from version control to
prevent exposure of authentication secrets.