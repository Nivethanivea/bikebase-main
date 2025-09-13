# Bike Listing Backend

This project is a bike listing application backend built with TypeScript and Express. It provides functionalities for managing bike data, user authentication, and handling user favorites.

## Features

- User registration and login
- CRUD operations for bike listings
- Manage user favorites
- JWT-based authentication
- Error handling middleware

## Project Structure

```
bike-listing-backend
├── src
│   ├── app.ts                # Entry point of the application
│   ├── config
│   │   └── database.ts       # Database connection configuration
│   ├── controllers
│   │   ├── authController.ts  # User authentication logic
│   │   ├── bikeController.ts  # Bike management logic
│   │   └── favoriteController.ts # User favorites management
│   ├── middlewares
│   │   ├── authMiddleware.ts  # Authentication middleware
│   │   └── errorHandler.ts     # Error handling middleware
│   ├── models
│   │   ├── Bike.ts            # Bike model schema
│   │   ├── User.ts            # User model schema
│   │   └── Favorite.ts        # Favorite model schema
│   ├── routes
│   │   ├── authRoutes.ts      # Authentication routes
│   │   ├── bikeRoutes.ts      # Bike routes
│   │   └── favoriteRoutes.ts   # Favorite routes
│   ├── services
│   │   ├── authService.ts      # Business logic for authentication
│   │   ├── bikeService.ts      # Business logic for bike management
│   │   └── favoriteService.ts   # Business logic for favorites management
│   └── utils
│       ├── jwtUtils.ts        # JWT utility functions
│       └── validation.ts      # Input validation functions
├── package.json               # NPM dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── .env                       # Environment variables
├── .gitignore                 # Git ignore file
└── README.md                  # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd bike-listing-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables in the `.env` file:
   ```
   DATABASE_URL=<your-database-url>
   JWT_SECRET=<your-jwt-secret>
   ```

4. Run the application:
   ```
   npm start
   ```

## Usage

- **Authentication**: Use the `/auth` routes for user registration and login.
- **Bike Management**: Use the `/bikes` routes for creating, retrieving, updating, and deleting bike listings.
- **Favorites**: Use the `/favorites` routes to manage user favorites.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.