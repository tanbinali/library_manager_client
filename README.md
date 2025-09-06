# Library Manager

A modern web application to manage books, authors, and user profiles. Built with React, React Hook Form, and JWT authentication, this app allows users to register, login, browse books, and manage their profiles efficiently.

## Features

- **User Authentication**: Register, login, and logout using JWT.
- **Profile Management**: Update user profile information.
- **Password Management**: Reset forgotten passwords via email.
- **Books Catalog**: Browse all books with details like title, author, ISBN, category, and availability.
- **Responsive Design**: Fully responsive interface using Tailwind CSS and DaisyUI components.

## Technologies Used

- **Frontend**: React, React Router, React Hook Form, Tailwind CSS, DaisyUI
- **API Client**: Axios (`apiClient`) for backend requests
- **Authentication**: JWT-based authentication
- **Backend**: Django REST Framework (or your API backend)

## Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn
- Backend API running (or adjust `apiClient` URL to your backend)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/tanbinali/library_manager_client.git
   cd library-manager
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:

   ```bash
   npm start
   # or
   yarn start
   ```

4. Open the app in your browser at `http://localhost:5173`.

## Project Structure

```
src/
 ├─ components/        # Reusable UI components
 ├─ hooks/             # Custom hooks (e.g., useAuth)
 ├─ pages/             # Page components (Login, Profile, Books, etc.)
 ├─ services/          # API clients (apiClient)
 ├─ App.jsx            # Main app and routes
 └─ index.jsx          # Entry point
```

## Usage

- Navigate to `/login` to log in.
- View the list of books on `/books`.
- Manage your profile on `/profile`.
- Reset forgotten passwords via `/reset-password`.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature`
3. Make your changes and commit: `git commit -m "Add some feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request.

## License

This project is licensed under the MIT License.
