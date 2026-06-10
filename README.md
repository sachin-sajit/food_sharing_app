# Food Sharing App: Authentication Portal

A complete Node.js/Express web authentication portal for a Food Sharing App. It integrates with **Airtable** as a cloud database to handle secure user registrations and logins, alongside a dedicated administrator login channel.

---

## Features

- **User Registration**: Submits username, email, and password to the server, verifying against existing duplicates in Airtable before adding new records.
- **User Login**: Queries Airtable in real-time to authenticate matching credentials.
- **Admin Portal**: A dedicated gateway for administrators (hardcoded to username `admin` and password `admin123` for demonstration).
- **Responsive Frontend**: Static landing, signup, and login pages built with HTML5, CSS3, and dynamic AJAX requests using the Fetch API.
- **Environment Isolation**: Uses `.env` to protect Airtable API keys and Base configuration settings.

---

## Tech Stack

- **Backend**: Node.js, Express.js, Airtable JS SDK, dotenv, CORS, body-parser.
- **Frontend**: HTML5, CSS3 (Shared and Main layouts), Vanilla JavaScript.
- **Database**: Airtable Base (Cloud spreadsheet database).

---

## Database Configuration (Airtable)

This project connects to Airtable to store user profiles. 

### Recommended Airtable Schema
Create a table in your Airtable Base named **`Users`** with the following fields:
1. **`Username`** (Single-line text) - Unique username.
2. **`Email`** (Email) - Unique identifier used for logging in.
3. **`Password`** (Single-line text) - User password. *(Note: For production environments, ensure you hash passwords on the backend before storing).*

---

## Installation & Setup

### 1. Clone & Install Dependencies
Navigate to your project root folder and run:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (you can copy `.env.example`) and fill in your Airtable developer credentials:
```env
AIRTABLE_API_KEY=your_personal_access_token_here
AIRTABLE_BASE_ID=your_airtable_base_id_here
AIRTABLE_TABLE_NAME=Users
```

### 3. Run the Server
Start the Express server:
```bash
npm start
```
The server will start running on **`http://localhost:3000`**. You can open this URL in your web browser to access the landing page.

---

## File Directory

- **`server.js`**: Express server handling API routes (`/api/register`, `/api/login`, `/api/admin-login`) and Airtable read/write operations.
- **`main_login_page.html`**: The portal entrance/landing page.
- **`login_page.html`**: User login interface.
- **`signup_page.html`**: User signup/registration interface.
- **`admin_login_page.html`**: Special login page for administrators.
- **`script.js` / `signup_script.js` / `admin_script.js`**: Frontend scripts driving API requests and user redirection.
- **`shared_styles.css` / `main_styles.css`**: CSS styling sheet for a unified and clean design.
- **`.gitignore`**: Excludes local environment configurations (`.env`) and Node modules.
