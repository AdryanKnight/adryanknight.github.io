# Travlr Getaways - CS 465 Full Stack Development

## Project Overview

Travlr Getaways is a full stack web application developed throughout CS 465. The project includes a customer-facing website, a RESTful API, a MongoDB/Mongoose data layer, and an Angular single-page application (SPA) for administrators. The final iteration also adds authentication and authorization so administrative trip-management functions are protected.

## Architecture

### Frontend Development

This project used multiple approaches to frontend development. The customer-facing portion uses Express with Handlebars templates, HTML, CSS, and JavaScript to render pages through the server. This approach works well for the public-facing travel site because the server can assemble the requested page and send completed HTML to the browser.

The administrative side uses an Angular single-page application. Unlike the Express-rendered site, the SPA loads the application in the browser and updates views without requiring a complete page reload for every action. Angular components separate features such as the trip listing, trip cards, adding trips, editing trips, and login. This makes the administrative interface more interactive and easier to organize into reusable pieces.

JavaScript is important across the full stack because it supports the Express/Node.js server and the logic used by the client applications. The project therefore demonstrates both server-rendered frontend development and a client-side SPA while using JavaScript and TypeScript throughout the application.

### Why the Backend Uses MongoDB

The backend uses MongoDB with Mongoose because the application data fits naturally into a document-oriented structure. Trip information can be represented as documents containing fields such as code, name, length, start date, resort, price, image, and description. MongoDB does not require the same rigid table structure as a relational database, which makes it convenient for a JavaScript-based application where data is frequently exchanged as JSON-like objects. Mongoose adds schemas and validation so the application can still enforce the expected structure of trip and user data.

## Functionality

### JSON and Full Stack Communication

JSON and JavaScript are related but serve different purposes. JavaScript is a programming language used to create application logic, while JSON is a text-based data format used to represent and exchange structured information. In Travlr Getaways, JSON connects the frontend and backend through the REST API. For example, the Angular administration SPA sends requests to API endpoints, and the API returns trip or authentication data in JSON format. The frontend can then convert that response into objects and display or manipulate the information for the user.

### Refactoring and Reusable UI Components

Throughout the full stack development process, code was refactored as the project moved from static pages toward database-driven and component-based functionality. Trip information that could have been repeated directly in individual pages was moved into the MongoDB data layer and retrieved through the API. On the Angular side, functionality was divided into reusable components such as the trip-card and trip-listing components instead of repeating the same markup and logic for every trip. Separate add-trip, edit-trip, and login components also keep individual responsibilities organized.

Reusable UI components improve efficiency because a component can be written once and used wherever the same interface or behavior is needed. They also make maintenance easier, reduce duplicated code, improve consistency, and allow changes to be made in one location instead of many separate pages.

## Testing

Testing a full stack application requires checking more than whether a page appears correctly in the browser. API endpoints must be tested according to the HTTP method and expected behavior. GET requests verify that data can be retrieved, POST requests verify that new data can be created, PUT requests verify that existing data can be updated, and DELETE requests verify that data can be removed. Tools such as Postman are useful because they allow the developer to send requests directly to an endpoint, provide JSON request bodies, add headers, and inspect HTTP status codes and returned data.

Security adds another layer to testing. In the final Travlr iteration, users register or log in to receive a JSON Web Token (JWT). Passwords are stored as salted PBKDF2 hashes rather than plaintext. Administrative POST, PUT, and DELETE trip operations require a valid Bearer token, while public trip-reading functionality remains accessible. Testing therefore includes confirming both successful and unsuccessful cases. Protected requests without authorization should return an HTTP 401 response, while the same request with a valid token should be permitted. The Angular admin application also uses a login component, route guard, local token storage, logout functionality, and an HTTP interceptor that attaches the token to protected API requests. These layers demonstrate why full stack testing must cover the frontend, API, database operations, authentication, authorization, and communication between each part of the application.

## Reflection

This course helped me move closer to my professional goals by giving me practical experience building a complete application instead of working with only one part of the development process. I gained experience with Node.js, Express, Handlebars, Angular, TypeScript, MongoDB, Mongoose, RESTful APIs, JSON, authentication, and application security. More importantly, I learned how the frontend, backend, database, and API depend on one another and how to troubleshoot problems across those layers.

Completing Travlr Getaways also strengthened skills that can make me more marketable in a software or technology career. I now have experience developing a full stack application, organizing code into reusable components, creating and testing API endpoints, working with a NoSQL database, and implementing secure authentication and authorization. The final project gives me a portfolio example that demonstrates not only programming knowledge but also my ability to take an application through multiple stages of development, testing, refactoring, and security improvements.

## Security Features

The final application includes:

- User registration and login endpoints
- Salted PBKDF2 password hashing
- HMAC-SHA256 JSON Web Tokens
- Bearer-token protection for administrative create, update, and delete operations
- Angular administrator login
- Authentication route guard
- Local token storage and logout
- HTTP interceptor for authenticated API requests

For production deployment, `JWT_SECRET` should be set through the environment rather than relying on the classroom-development fallback value.

## Running the Project

### Express API and Customer Site

1. Run `npm install` in the project root.
2. Start MongoDB locally.
3. Run `npm run seed` if the trip database needs to be populated.
4. Run `npm start`.

### Angular Administration SPA

1. Open a second terminal in the `app_admin` directory.
2. Run `npm install`.
3. Run `npm start`.
4. Open the Angular development URL shown in the terminal and navigate to `/login`.

See `MODULE7_TESTING.txt` for the authentication and CRUD verification sequence.
