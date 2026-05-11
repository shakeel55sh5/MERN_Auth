Project Overview: MVC Authentication System
This project is a secure, session-based authentication system built with Node.js, Express, and MongoDB. It handles user registration, login, and role-based access control (Admin/User).

Step 1: Environment & Dependency Setup
The project begins by initializing the Node.js environment and installing core libraries:

Express: To handle routing and server logic.  

Mongoose: To provide a structured schema for MongoDB.  

Bcryptjs: For secure password hashing.  

Express-Session & Connect-Mongo: To manage persistent user sessions in the database.  

Step 2: Data Modeling (The Model)
We defined a User schema in the models/ directory. This acts as the blueprint for our data.  

It includes fields for name, email, and password.

It features a userType field (e.g., 'admin', 'guest') to enable different levels of access across the site.  

Step 3: View Engine Configuration (The Views)
Using EJS (Embedded JavaScript), we created dynamic templates in the views/ folder.  

Auth Views: Forms for Signing Up and Signing In.

Protected Views: A "Congratulations" page for verified users and a "Dashboard" for administrators.

Layouts: Standardized HTML structures to display personalized data like userName.

Step 4: Authentication Logic (The Controller)
The authController.js manages the "brain" of the application:  

Sign-Up: Captures user input, hashes the password using a salt factor of 12 for security, and saves the user to MongoDB.  

Sign-In: Retrieves the user by email, compares the entered password with the hashed version in the DB, and initiates a session.  

Logout: Destroys the session and clears the browser cookie to end the user's access.  

Step 5: Session & Security Middleware
This is the "Gatekeeper" layer of the project:  

Session Persistence: Sessions are stored in a dedicated sessions collection in MongoDB, ensuring users stay logged in even if the server restarts.  

isLoggedIn Middleware: Protects private routes by checking if isAuthenticated is true in the session.  

isAdmin Middleware: Restricts specific routes (like the Dashboard) to users whose userType is explicitly set to 'admin'.  

Cache Control: Implemented security headers to prevent browsers from storing sensitive pages in history, securing the logout process.  

Step 6: Routing & Integration
Finally, in app.js, all components are tied together. Routes are mapped to specific controller functions, and global middleware is used to ensure user data is available to all EJS templates for a personalized experience.
