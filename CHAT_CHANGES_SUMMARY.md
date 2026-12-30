# Changes Made in the Previous Chat

This document records the project changes made while configuring the app for
the `/ams` deployment path, reviewing API headers, and diagnosing the browser
errors shown in the shared screenshots.

## Application base path and routing

- **`vite.config.js`**
  - Set Vite's production `base` to `/ams/`, so built assets use the deployed
    application path.
- **`index.html`**
  - Changed favicon and touch-icon URLs to use Vite's `%BASE_URL%`.
  - Kept the Vite entry point as `/src/main.jsx`. An attempted
    `%BASE_URL%src/main.jsx` entry resolved to `/ams/src/main.jsx` during the
    build and failed; it was reverted to the source entry path.
- **`src/App.jsx`**
  - Set React Router's `BrowserRouter` basename from `import.meta.env.BASE_URL`
    so routes work beneath `/ams`.
- **`src/common/apiHeader.js`**
  - Adjusted the Super Admin organization-view route match so it still
    recognizes `/admin/organizations/:id/view` when the browser pathname has
    the `/ams` prefix.

## Assets and navigation beneath `/ams`

- **`src/components/AmsLogo.jsx`**
  - Changed logo image URLs to use Vite's base URL.
- **`src/Login/AuthBackground.jsx`**
  - Changed the ASCII Koi script URL, its script lookup, and the Geist Mono font
    URL to use Vite's base URL.
- **`src/Supersdmin/superAdminEndpoints.jsx`**
- **`src/student/StudentDashboard.jsx`**
- **`src/collegeAdmin/CollegeAdminDashboard.jsx`**
- **`src/companyAdmin/CompanyAdminDashboard.jsx`**
  - Changed authentication-expiry/redirect navigation to use the configured
    base URL when sending the browser to `/ams/login`.

## WAR build command and deployment notes

- **`package.json`**
  - Added `npm run build:war`, which runs `mvn clean package`.
- **`README.md`**
  - Added the `/ams` deployment URL and WAR build instructions.
  - Expected WAR output is `target\\ams.war`.

## API request headers

- **`src/common/apiHost.js`**
  - Removed the fixed `userid: "PCS01"` from the shared ERP context headers.
  - Kept `collegeid: "amsadmin_db"` and `zoneid: "Asia/Kolkata"` for login
    context.
- **`src/common/authService.js`**
  - Login now sends the username entered in the login form as the `userid`
    request header, with `Accept: */*`, JSON content type, and ERP context
    headers.
  - Subsequent authenticated API requests continue using the centralized
    `apiHeaders()` helper for `Accept: */*`, token, verified user, role,
    organization, and timezone headers.
- **`src/common/authService.test.js`**
  - Added a focused test verifying login sends the entered username and
    expected ERP context headers, includes `Accept: */*`, and does not send an
    Authorization header before authentication.

### Browser-managed and response headers

- `Accept-Encoding`, `Accept-Language`, and `Connection` are controlled by the
  browser/network stack; frontend `fetch()` cannot reliably set them.
- `Access-Control-Allow-Origin` is a **server response header**, not a
  request header. The API server must return it for the frontend origin; the
  frontend must not send it.
- `Raw` is a DevTools display/group label, not an HTTP header.

## Issues identified but not changed in this frontend project

- The screenshot showing `GET /ams/login` with **404** has an Nginx response.
  Nginx must be configured to serve the SPA entry point for client-side routes
  under `/ams`; no Nginx configuration was changed here.
- The earlier API screenshot showed an **OPTIONS 403** for
  `/erp/auth/login`. The API is on a different port from the frontend, so its
  Spring Boot backend must permit the frontend origin and required CORS
  headers/methods. The backend source/configuration is not in this frontend
  project and was not changed.
- The initial WAR build attempt failed because the HTML entry point had been
  given the base prefix. That entry path was corrected. A later build
  verification was not completed because permission to run the build was
  denied; no WAR artifact was confirmed as generated in this chat.

## Verification performed

- Ran:

  ```powershell
  node --test src/common/authService.test.js src/common/apiHeader.test.js
  ```

- Result: **15 tests passed, 0 failed**.
