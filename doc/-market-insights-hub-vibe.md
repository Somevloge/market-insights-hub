# Vibe for:  Market Insights Hub

## 📝 Product Requirements Document (PRD)
## 🚀 Project Intro
Market Insights Hub is a web platform designed to aggregate, categorize, and deliver financial news from various online sources, focusing on the cryptocurrency and Forex markets. The platform aims to serve the Ethiopian market and beyond, providing a clean, organized, and multilingual source of information for traders and enthusiasts. It addresses the challenge of information overload by employing automated news aggregation, intelligent categorization, and a user-friendly interface, enabling users to stay informed and make better decisions in the financial markets.

## 🎯 Goals
The primary goal of the Market Insights Hub is to provide a centralized and organized source of financial news for traders and enthusiasts, particularly in the Ethiopian market. This platform aims to solve the problem of information overload by categorizing news into specific areas of interest, improving user access to pertinent information, and fostering informed decision-making in financial markets.

## 👥 Target Users
Our primary target users are traders and enthusiasts in the cryptocurrency and Forex markets in Ethiopia, ranging from beginners to experienced professionals. These users are actively seeking financial news and analysis to inform their trading decisions. Secondary target users include anyone interested in general financial and technological news who want a curated and organized source of information.

## ✨ Key Features
* As a user, I want to view a list of the latest financial news articles.
* As a user, I want to filter news articles by category (Crypto, Forex, Tech, Blockchain).
* As a user, I want to read a full news article.
* As a user, I want to register for an account using my email and password.
* As a user, I want to log in to my account.
* As a user, I want to view and manage my profile information.
* As an admin, I want to create, edit, and delete news articles.
* As a user, I want to be able to use the platform in both English and Amharic.
* As a user, I want the site to load quickly and be responsive.
* As a user, I want to easily find the information I need.

## 🗺️ User Flows
1.  **Registration:** User navigates to the registration page, fills out the registration form, and submits it. The system validates the input, creates a new user account, and redirects the user to the login page.
2.  **Login:** User navigates to the login page, enters their email and password, and submits the form. The system authenticates the user, generates a JWT, and stores it in local storage or a cookie. The user is then redirected to the home page.
3.  **News Browsing:** User navigates to the home page, views a list of the latest news articles, and can filter by category. The user clicks on a news article to read the full content.
4.  **Profile Management:** User navigates to the profile page, views their profile information, and can update their settings. The system retrieves the user's profile information from the database and displays it on the page. The user can submit changes to update their profile.
5.  **Admin News Management:** An admin user logs in and navigates to the admin dashboard. The admin can create, edit, and delete news articles. The system validates the input, updates the database, and displays a success message.

## 🛠️ Technical Requirements
*   The platform must be responsive and accessible on both desktop and mobile devices.
*   The backend must be scalable to handle a growing number of users and data.
*   The platform must support multilingual content (English and Amharic).
*   The platform must be secure and protect user data.
*   The platform must be able to integrate with various news sources and APIs.
*   The platform must have an automated news aggregation and categorization system.
*   The platform must have a user authentication and authorization system.
*   The platform should be deployed on a cloud platform (e.g., AWS, Google Cloud, Azure).

## 📝 Prompt Requirements
### Guidelines
*   **Architecture:** Use a modular and component-based architecture for both the frontend and backend. This will make the application easier to maintain and scale.
*   **Coding Style:** Follow a consistent coding style (e.g., Airbnb style guide) and use a linter and code formatter.
*   **Testing:** Write comprehensive unit and integration tests for all critical functionality.
*   **Security:** Implement robust security measures to protect against common web vulnerabilities.
*   **Performance:** Optimize the application for performance and minimize bundle size.
*   **Accessibility:** Ensure the application is accessible to users with disabilities.
*   **Deployment:** Automate the build, test, and deployment process.
*   **Human-AI Workflow:** Treat the AI as a powerful intern. Provide clear and concise instructions, review its output carefully, and provide feedback for improvement.  Use the AI to automate repetitive tasks and generate boilerplate code, but always retain control over the final product.
### Guidance
*   **Frontend:** When prompting for UI components, be specific about the desired styling, responsiveness, and user interactions. For example, specify the exact color scheme, font sizes, and animations.
*   **Backend:** When prompting for API endpoints, be clear about the required input parameters, output format, and error handling.  Specify the desired authentication and authorization mechanisms.
*   **Data Model:** Clearly define the database schema and relationships between different entities. Provide sample data for testing.
*   **AI Prompting Patterns:** Use chain-of-thought prompting to guide the AI through complex tasks.  Break down large tasks into smaller, more manageable subtasks.
*   **Pitfalls:** Avoid ambiguous language.  Be specific about the desired behavior and constraints.  Double-check the AI's output for accuracy and completeness.  Prompt the AI to self-correct and improve its output.
*   **Example:**  Instead of prompting “Create a login form,” prompt “Create a React component named `LoginForm` with fields for email and password. Use Material UI for styling. Implement input validation using Formik.  Send the credentials to the `/users/login` API endpoint and store the JWT in local storage.  Display an error message if the login fails.”
### Guardrails
*   **Code Quality:** All code must pass linting and formatting checks.  Unit tests must achieve a minimum coverage of 80% for all critical components.
*   **Security:** No hardcoded secrets allowed.  Input validation must be implemented on all API endpoints.  Regular security audits must be conducted.
*   **Performance:** Page load times must be under 3 seconds.  API response times must be under 500ms.  The application must be able to handle a minimum of 100 concurrent users.
*   **Accessibility:** The application must be WCAG compliant.
*   **Deployment:** Automated deployment pipelines must be in place.
*   **AI Hallucination:** Double check facts presented by AI developer and ensure the code performs as requested. The system should log attempted security violations for human review.
*   **Data Integrity:** The AI should not generate unrealistic or misleading data.

---

## 🤖 AI Developer Prompts

### Frontend Prompt
```
Develop a React-based frontend for the Market Insights Hub. Implement the following components:

*   `Header`: Contains the logo, navigation menu, and user authentication links (login/register/profile).
*   `NewsList`: Displays a list of news articles.  Fetch data from the `/news` API endpoint.  Implement pagination.
*   `NewsArticle`: Displays a single news article. Fetch data from the `/news/:id` API endpoint.
*   `LoginForm`: Handles user login. Sends credentials to the `/users/login` API endpoint and stores the JWT in local storage or a cookie.
*   `RegisterForm`: Handles user registration. Sends user data to the `/users/register` API endpoint.
*   `ProfilePage`: Displays user profile information.  Fetch data from the `/users/me` API endpoint (requires JWT).
*   `AdminDashboard`: (Admin only) Allows admins to create, edit, and delete news articles.  Utilize the `/news` and `/news/:id` API endpoints.

Implement responsive design using CSS media queries or a CSS framework like Material UI or Tailwind CSS. Implement routing using React Router. Use Axios or Fetch API for making API requests. Implement state management using React Context or Redux.  Implement multilingual support using i18next. Display ads using a suitable ad component, ensuring minimal intrusion on user experience.

**Specifically:**

1.  Implement a clean and modern UI design, adhering to the branding style guide.
2.  Use Material UI or Tailwind CSS for styling and responsiveness.
3.  Implement user authentication with JWT stored in local storage or HTTP-only cookies.  Handle token expiration and refresh.
4.  Implement role-based authorization to restrict access to admin-only features.
5.  Implement input validation in the forms using Formik or React Hook Form.
6.  Implement error handling and display user-friendly error messages.
7.  Implement loading indicators for API requests.
8.  Write comprehensive unit and integration tests using Jest and React Testing Library.
9. Implement Amharic and English language options.

**IMPORTANT:**

*   Never hardcode API endpoints or secrets in the frontend code.  Use environment variables.
*   Sanitize all user inputs to prevent XSS attacks.
*   Protect sensitive data, such as JWTs, from being exposed.
*   Implement proper error handling and display user-friendly error messages.
*   Ensure the application is accessible to users with disabilities (WCAG compliance).
*   Optimize the application for performance and minimize bundle size.
*   Provide clear and concise documentation for all components and functions.
* Implement best practices for React development (e.g., using functional components and hooks).
```

### Backend Prompt
```
Develop a Node.js backend with Express.js to handle API requests for the Market Insights Hub. Use MongoDB for the database to store news articles, user accounts, and potentially user preferences. Implement RESTful API endpoints for:

*   `/news`: GET (fetch news articles with optional category filtering), POST (add a new article - admin only).
*   `/news/:id`: GET (fetch a specific news article), PUT (update an article - admin only), DELETE (delete an article - admin only).
*   `/users/register`: POST (register a new user).
*   `/users/login`: POST (login an existing user, return JWT).
*   `/users/me`: GET (fetch user profile - requires JWT).

Implement user authentication with JWTs. Use Passport.js for social login (Google). Set up environment variables for API keys, database connection strings, and JWT secrets. Implement robust error handling and logging.  Implement an automated news aggregation service to poll sources every 15 minutes. Use Axios to fetch data and Cheerio to scrape websites if necessary. Implement API rate limiting to prevent abuse. Ensure all routes are protected with appropriate authentication and authorization middleware. Use Mongoose to define schemas for NewsArticle and User. Implement multilingual support using i18next for backend responses.

**Specifically:**
1.  Create `NewsArticle` schema with fields: `title`, `content`, `category` (enum: `crypto`, `forex`, `tech`, `blockchain`), `source`, `url`, `datePublished`, `language` (enum: `en`, `am`).
2.  Create `User` schema with fields: `email`, `password` (hashed), `firstName`, `lastName`, `role` (enum: `admin`, `standard`).
3.  Implement API endpoints with validation using Joi or Express Validator.
4.  Implement admin-only routes using JWT and role-based authorization.
5.  Implement cron jobs using `node-cron` to automatically fetch and categorize news.
6.  Write comprehensive unit and integration tests using Jest and Supertest.
7.  Configure CORS to allow requests from the frontend domain.
8.  Use Winston or similar library for logging all API requests and errors.

**IMPORTANT:**
*   Never hardcode secrets.  Use environment variables and a `.env` file (ignored by Git).
*   Sanitize all user inputs to prevent XSS and SQL injection attacks.  Use Helmet.js for basic security headers.
*   Implement input validation on all endpoints to prevent bad data from entering the database.
*   Use try-catch blocks and proper error handling to prevent the server from crashing.
*   Implement rate limiting to prevent abuse.
*   Ensure all database interactions are asynchronous and non-blocking.
*   Implement proper logging and monitoring to detect and respond to issues quickly.
```

---

## 🎨 Branding Style Guide
- **Primary Color**: #2E7D32
- **Secondary Color**: #FFCA28
- **Headline Font**: Montserrat
- **Body Font**: Roboto
- **Logo Concept**: A stylized compass pointing towards upward trending graph lines, symbolizing direction and growth in the financial markets. Alternatively, an open book with financial charts emanating from it, representing knowledge and insight.
- **Brand Tone**: Professional, informative, and trustworthy. Avoid sensationalism and focus on delivering factual information in a clear and concise manner.
- **Brand Personality**: Knowledgeable, reliable, and insightful. A trusted guide in the financial markets, providing clarity and empowering users to make informed decisions.
- **Elevator Pitch**: Market Insights Hub delivers categorized financial news from trusted sources, providing traders and enthusiasts with the information they need, when they need it, in a format that's easy to understand.
- **Positioning Statement**: For Ethiopian traders and financial enthusiasts, Market Insights Hub is the go-to platform for curated and categorized financial news, providing a clear and efficient way to stay informed in the fast-paced world of crypto, forex, and tech.
- **Storytelling Advice**: Focus on stories of successful traders who have leveraged Market Insights Hub to make informed decisions. Highlight the platform's ability to cut through the noise and deliver actionable insights. Emphasize the platform's commitment to providing reliable and unbiased information.

---

## 💻 Recommended Tech Stack
| Category | Component | Benefits | Justification |
|----------|-----------|----------|---------------|
| Frontend | React | A powerful and flexible JavaScript framework for building user interfaces. | React's component-based architecture and large ecosystem make it ideal for building a dynamic and interactive news platform. |
| Frontend | Material UI or Tailwind CSS | A popular CSS framework that provides pre-built components and styling options, simplifying the development process and ensuring a consistent look and feel. | Material UI or Tailwind CSS can accelerate development and ensure a visually appealing and responsive user interface. |
| Frontend | Axios | A lightweight JavaScript library for making HTTP requests. | Axios simplifies the process of fetching data from the backend API. |
| Backend | Express.js | A widely used Node.js web application framework that provides a robust set of features for building APIs and web applications. | Express.js is a fast, flexible, and minimalist framework that simplifies backend development. |
| Database | MongoDB | A NoSQL database that is well-suited for storing unstructured and semi-structured data, such as news articles. | MongoDB's flexible schema and scalability make it a good choice for storing news articles and user data. |
| Backend | Mongoose | A popular Object-Relational Mapping (ORM) library for Node.js that simplifies database interactions. | Mongoose provides a higher-level abstraction over MongoDB, making it easier to define schemas and interact with the database. |
| Backend | Cheerio | A JavaScript library for parsing HTML and XML documents. | Cheerio is useful for scraping data from websites that do not have APIs. |
| Backend | node-cron | A Node.js library for scheduling cron jobs. | node-cron is used to automate the news aggregation process. |
| Both Frontend and Backend | i18next | A library for implementing internationalization (i18n) in JavaScript applications. | i18next is essential for providing multilingual support in the application. |
| Backend | Passport.js | Authentication Library. | Passport.js simplifies implementation of authentication strategies including social logins |
| Backend | Winston | Logging Library. | Winston allows developers to create logs and events and capture debugging information. |


---

## ✅ Developer Guidelines
- Adhere to the DRY (Don't Repeat Yourself) principle: Abstract common logic into reusable components or functions.
- Implement Test-Driven Development (TDD): Write tests before implementing the code to ensure functionality meets requirements.
- Write clear, concise, and well-documented code. Use JSDoc or similar documentation standards.
- Follow a consistent coding style (e.g., Airbnb style guide) and use a linter (e.g., ESLint) and code formatter (e.g., Prettier).
- Use environment variables for all configuration settings, API keys, and secrets.
- Never commit secrets to the repository. Use a `.env` file (ignored by Git) for local development.
- Implement robust error handling and logging.
- Sanitize all user inputs to prevent XSS and SQL injection attacks.
- Use secure coding practices to prevent vulnerabilities.
- Follow the principle of least privilege: Grant users only the permissions they need.
- Implement regular security audits and penetration testing.
- Automate the build, test, and deployment process using CI/CD pipelines.
- Use version control (Git) for all code and configurations.
- Write unit and integration tests for all critical functionality.
- Monitor the application for performance and security issues.
- Human developer acts as a mentor, reviewing AI generated code to ensure quality and security. AI developer acts as a highly efficient intern, generating code based on precise instructions.
- AI developers shall automatically document code and follow instructions given. If there are conflicting instructions, the AI developer should report them to a human developer.