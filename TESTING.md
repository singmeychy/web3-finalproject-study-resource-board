# Testing Table

Fill in **Actual result** and **Pass/Fail** while testing in the browser (use a second browser or incognito window for second-user ownership tests).

**Tester / Date:** November 26, 2026

| # | Scenario | Action / Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| 1a | Register valid user | On `/register`, enter `alice`, `alice@example.com`, password `Password1` | Account created, logged in, flash message `"Account created! Welcome, alice!"`, redirected to `/dashboard`, new row in MySQL `users` with bcrypt `password_hash` | Tested in headless Chrome & API (`POST /api/auth/register` `201`): redirected to `/dashboard`, flash `"Account created! Welcome, <user>!"` displayed, user persisted in MySQL | Pass |
| 1b | Duplicate user rejected | Register `alice` again (and test another username with `alice@example.com`) | `409` error `"That username or email is already registered."`, no duplicate row inserted | Returned `409` `"That username or email is already registered."` for both duplicate username and duplicate email; UI displayed the error | Pass |
| 1c | Registration validation | Register with invalid username (`ab`), invalid email (`bad`), or short password (`123`) | `400` validation error message(s) shown, no account created | Returned `400` with validation errors (`Username must be 3-30 letters, numbers or underscores.`, `Please enter a valid email address.`, `Password must be at least 8 characters.`); UI displayed validation errors | Pass |
| 2a | Login valid | On `/login`, log in with `alice` (or `alice@example.com`) and `Password1` | Redirected to `/dashboard`, flash `"Welcome back, alice!"`, sidebar shows `alice` (`Student`); public navbar shows `Signed in as alice` | Both username and email login returned `200`; UI redirected to `/dashboard` with flash `"Welcome back, <user>!"` | Pass |
| 2b | Login invalid | Enter wrong password or unknown username | `401` error `"Incorrect username/email or password."` | Returned `401` `"Incorrect username/email or password."`; UI displayed the error message | Pass |
| 2c | Demo login (optional) | After running `npm run demo-user`, click **Quick Fill Demo** on `/login` and submit | Logs in as `demo` (`Demo1234`) and opens `/dashboard` | Clicked **Quick Fill Demo** and submitted: logged in as `demo` (`200`) and opened `/dashboard` | Pass |
| 3a | Create valid resource | On `/resources/new`, enter title, description, valid `https://...` link, choose a category, status `published`, submit | `201` `"Resource created."`, redirected to `/resources/:id`, new row in MySQL `resources` | `POST /api/resources` returned `201` (`"Resource created."`); UI redirected to `/resources/:id` with flash `"Resource created."` | Pass |
| 3b | Empty required fields | Submit `/resources/new` with blank title/description/link | `400` error (`"Title is required."` etc.), nothing saved | Returned `400` (`"Title is required. Description is required. Link is required."`); UI displayed `"Title is required"` error | Pass |
| 3c | Invalid category ID | Send `category_id=9999` via DevTools / `curl` to `POST /api/resources` | `400` `"Selected category does not exist."` | API returned `400` `{"error":"Selected category does not exist."}` | Pass |
| 3d | Invalid link / status | Send link `abc` or status `hacked` via `curl` to `POST /api/resources` | `400` validation error (`"Link must be a valid http(s) URL..."` / `"Status must be draft or published."`) | Invalid link returned `400` (`"Link must be a valid http(s) URL (max 500 characters)."`), invalid status returned `400` (`"Status must be draft or published."`) | Pass |
| 4a | Browse library | Open `/library` while logged out | Published resources listed (180 from seed); `draft` resources are not shown | `/library` rendered 181 published resource cards (180 seeded + 1 existing published); 0 drafts shown | Pass |
| 4b | Keyword search | On `/library`, search `Calculus` (or `algebra`) and submit | Only matching published resources shown; active keyword filter chip appears | Searching `Calculus` filtered list to 6 matching published resources | Pass |
| 4c | Category filter | Choose `"Computer Science & Programming"` from the category dropdown | Only published resources in that category are shown | Clicking the `Computer Science & Programming` category tab filtered to all 9 published resources in that category | Pass |
| 4d | Media type filter | Click **Videos (...)** then **Documents (...)** on `/library` | List updates to show only video resources or only document resources | **Videos** showed 100 resources and **Documents** showed 81 resources (total 181) | Pass |
| 4e | Empty search result | Search `zzzzzz` on `/library` | `"No resources found"` empty-state card shown with `"Clear all filters"` button | Displayed `"No resources found"` empty-state card with `"Clear all filters"` button; API returned `[]` | Pass |
| 4f | Video & Document details | Open a YouTube video resource and a document resource on `/resources/:id` | Video shows embedded YouTube player (`Video Lesson Preview`); document shows `Document Preview` card with `"Open Full Document"` link | Video page rendered `Video Lesson Preview` with embedded `<iframe>`; document page rendered `Document Preview` with `"Open Full Document"` link | Pass |
| 5a | Update own resource | On `/my` or `/resources/:id`, click Edit, change title/status (e.g., to `draft`), save | `"Resource updated."` flash message, changes visible on `/resources/:id` and in MySQL | `PUT /api/resources/:id` returned `200` `{"message":"Resource updated."}`; UI showed `"Resource updated."` flash and updated title | Pass |
| 5b | Delete own resource | Click Delete, click **Cancel** first, then click Delete → **OK** | Cancel keeps the resource; OK deletes the row (and uploaded image file) with confirmation message | Cancel kept resource on `/resources/:id`; OK deleted resource (`200`), redirected to `/library` with confirmation flash, and removed uploaded file | Pass |
| 6a | Second user UI | Register/log in as `bob` in incognito, open `alice`'s published resource `/resources/<alice_id>` | No Edit or Delete buttons shown | Logged in as second user on `/resources/:id`: 0 Edit/Delete buttons rendered | Pass |
| 6b | Direct edit API block | As `bob`, send `PUT /api/resources/<alice_id>` with `bob`'s cookie | `403` `"You can only edit your own resources."` | API returned `403` `"You can only edit your own resources."` | Pass |
| 6c | Direct delete API block | As `bob`, send `DELETE /api/resources/<alice_id>` with `bob`'s cookie | `403` `"You can only delete your own resources."`, resource still exists in DB | API returned `403` `"You can only delete your own resources."`; `GET /api/resources/<id>` still returned `200` | Pass |
| 6d | Direct edit URL block | As `bob`, visit `/resources/<alice_id>/edit` directly | Error `"You can only edit your own resources."` shown | UI displayed `"You can only edit your own resources."` | Pass |
| 6e | Draft privacy | As `bob` (or logged out), visit `/resources/<alice_draft_id>` | `"Resource not found"` page (`404`) | API returned `404` for both second user and anonymous; UI displayed `"Resource not found"` | Pass |
| 7a | Valid image upload | Upload a JPEG or PNG (`<= 2 MB`) on `/resources/new` | File saved to `server/uploads/` with random hex name; image displays on card and `/resources/:id` | API upload of valid PNG returned `201`, saved random hex filename in `server/uploads/`, and `GET /uploads/<filename>` returned `200` | Pass |
| 7b | Wrong file type | Try selecting a `.gif` or `.pdf` in the image input | Client/server rejects with `"Only JPEG or PNG images are allowed."` | Uploading `.gif` returned `400` `"Only JPEG or PNG images are allowed."` | Pass |
| 7c | Fake extension upload | Rename a `.txt` file to `.png` and upload via `curl` or form | Server `checkImageSignature` rejects with `400` `"File content is not a valid JPEG or PNG image."` | Uploading text bytes as `.png` rejected by `checkImageSignature` with `400` `"File content is not a valid JPEG or PNG image."` | Pass |
| 7d | Oversized image | Upload a JPEG/PNG `> 2 MB` | Rejected with `"Image is too large (maximum 2 MB)."` | Uploading `> 2 MB` PNG returned `400` `"Image is too large (maximum 2 MB)."` | Pass |
| 7e | No image attached | Create and view a resource without an image (or click remove image on edit) | Card and details view render cleanly with no image box and no broken image icon | Resource created without image rendered cleanly on `/resources/:id` with no broken image | Pass |
| 8a | Logout | Click **Log out** in the dashboard sidebar | Flash `"You have been logged out."`, redirected to `/library`, navbar shows **Log in** / **Register** | Clicking **Log out** called `POST /api/auth/logout` (`200`), redirected to `/library` with `"You have been logged out."` flash; `/api/auth/me` returned `{ user: null }` | Pass |
| 8b | Protected UI routes | While logged out, open `/dashboard`, `/my`, `/resources/new`, or `/resources/1/edit` | Redirected to `/login` with `"Please log in or register to share and manage study resources."` | Visiting `/dashboard` while logged out redirected to `/login` showing `"Please log in or register to share and manage study resources."` | Pass |
| 8c | Protected API routes | Send `POST /api/resources` or `GET /api/resources/mine` without session cookie | `401` `"Please log in to do that."` | Both `POST /api/resources` and `GET /api/resources/mine` without session cookie returned `401` `"Please log in to do that."` | Pass |
| 9 | Missing / invalid ID | Visit `/resources/99999`, `/resources/abc`, or `/unknown-page` | Friendly `"Resource not found"` or `NotFound` page shown | API returned `404` for `99999` and `400` for `abc`; UI rendered `"not found"` pages for all three routes | Pass |
| 10 | Persistence across restart | Restart `study-board/server`, log back in, and browse `/library` & `/my` | All users and resources persist in MySQL (note: restart clears in-memory sessions so re-login is expected) | After restarting Node server: prior session cleared (`user: null`), re-login succeeded (`200`), and all MySQL resources persisted (`181` public, `200` owned by `demo`) | Pass |
| 11 | Error safety | Temporarily stop MySQL service and load `/library` | Generic `"Something went wrong. Please try again later."` message; no SQL errors, stack traces, or credentials leaked to browser | Simulated DB outage with test server pointed to unreachable DB port (`39999`): `GET /api/resources` returned `500` `{"error":"Something went wrong. Please try again later."}` with no stack trace, SQL, or credentials | Pass |

## Quick `curl` Examples for Direct API Tests

Copy your `connect.sid` cookie value from **Browser DevTools → Application → Cookies → `http://localhost:5173`**:

```bash
# 1. Test unauthorized delete (Scenario 6c)
curl -i -X DELETE http://localhost:3001/api/resources/1 \
  -H "Cookie: connect.sid=<bob_cookie>"

# 2. Test unauthenticated POST (Scenario 8c)
curl -i -X POST http://localhost:3001/api/resources

# 3. Test invalid category_id (Scenario 3c)
curl -i -X POST http://localhost:3001/api/resources \
  -H "Cookie: connect.sid=<alice_cookie>" \
  -F "title=Test" -F "description=Test desc" -F "link=https://example.com" \
  -F "category_id=9999" -F "status=published"
```
