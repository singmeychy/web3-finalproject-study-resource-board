# Testing Table

Fill in **Actual result** and **Pass/Fail** while testing in the browser (use a second browser or incognito window for second-user ownership tests).

**Tester / Date:** ________________________

| # | Scenario | Action / Input | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|
| 1a | Register valid user | On `/register`, enter `alice`, `alice@example.com`, password `Password1` | Account created, logged in, flash message `"Account created! Welcome, alice!"`, redirected to `/dashboard`, new row in MySQL `users` with bcrypt `password_hash` | | |
| 1b | Duplicate user rejected | Register `alice` again (and test another username with `alice@example.com`) | `409` error `"That username or email is already registered."`, no duplicate row inserted | | |
| 1c | Registration validation | Register with invalid username (`ab`), invalid email (`bad`), or short password (`123`) | `400` validation error message(s) shown, no account created | | |
| 2a | Login valid | On `/login`, log in with `alice` (or `alice@example.com`) and `Password1` | Redirected to `/dashboard`, flash `"Welcome back, alice!"`, sidebar shows `alice` (`Student`); public navbar shows `Signed in as alice` | | |
| 2b | Login invalid | Enter wrong password or unknown username | `401` error `"Incorrect username/email or password."` | | |
| 2c | Demo login (optional) | After running `npm run demo-user`, click **Quick Fill Demo** on `/login` and submit | Logs in as `demo` (`Demo1234`) and opens `/dashboard` | | |
| 3a | Create valid resource | On `/resources/new`, enter title, description, valid `https://...` link, choose a category, status `published`, submit | `201` `"Resource created."`, redirected to `/resources/:id`, new row in MySQL `resources` | | |
| 3b | Empty required fields | Submit `/resources/new` with blank title/description/link | `400` error (`"Title is required."` etc.), nothing saved | | |
| 3c | Invalid category ID | Send `category_id=9999` via DevTools / `curl` to `POST /api/resources` | `400` `"Selected category does not exist."` | | |
| 3d | Invalid link / status | Send link `abc` or status `hacked` via `curl` to `POST /api/resources` | `400` validation error (`"Link must be a valid http(s) URL..."` / `"Status must be draft or published."`) | | |
| 4a | Browse library | Open `/library` while logged out | Published resources listed (180 from seed); `draft` resources are not shown | | |
| 4b | Keyword search | On `/library`, search `Calculus` (or `algebra`) and submit | Only matching published resources shown; active keyword filter chip appears | | |
| 4c | Category filter | Choose `"Computer Science & Programming"` from the category dropdown | Only published resources in that category are shown | | |
| 4d | Media type filter | Click **Videos (...)** then **Documents (...)** on `/library` | List updates to show only video resources or only document resources | | |
| 4e | Empty search result | Search `zzzzzz` on `/library` | `"No resources found"` empty-state card shown with `"Clear all filters"` button | | |
| 4f | Video & Document details | Open a YouTube video resource and a document resource on `/resources/:id` | Video shows embedded YouTube player (`Video Lesson Preview`); document shows `Document Preview` card with `"Open Full Document"` link | | |
| 5a | Update own resource | On `/my` or `/resources/:id`, click Edit, change title/status (e.g., to `draft`), save | `"Resource updated."` flash message, changes visible on `/resources/:id` and in MySQL | | |
| 5b | Delete own resource | Click Delete, click **Cancel** first, then click Delete → **OK** | Cancel keeps the resource; OK deletes the row (and uploaded image file) with confirmation message | | |
| 6a | Second user UI | Register/log in as `bob` in incognito, open `alice`'s published resource `/resources/<alice_id>` | No Edit or Delete buttons shown | | |
| 6b | Direct edit API block | As `bob`, send `PUT /api/resources/<alice_id>` with `bob`'s cookie | `403` `"You can only edit your own resources."` | | |
| 6c | Direct delete API block | As `bob`, send `DELETE /api/resources/<alice_id>` with `bob`'s cookie | `403` `"You can only delete your own resources."`, resource still exists in DB | | |
| 6d | Direct edit URL block | As `bob`, visit `/resources/<alice_id>/edit` directly | Error `"You can only edit your own resources."` shown | | |
| 6e | Draft privacy | As `bob` (or logged out), visit `/resources/<alice_draft_id>` | `"Resource not found"` page (`404`) | | |
| 7a | Valid image upload | Upload a JPEG or PNG (`<= 2 MB`) on `/resources/new` | File saved to `server/uploads/` with random hex name; image displays on card and `/resources/:id` | | |
| 7b | Wrong file type | Try selecting a `.gif` or `.pdf` in the image input | Client/server rejects with `"Only JPEG or PNG images are allowed."` | | |
| 7c | Fake extension upload | Rename a `.txt` file to `.png` and upload via `curl` or form | Server `checkImageSignature` rejects with `400` `"File content is not a valid JPEG or PNG image."` | | |
| 7d | Oversized image | Upload a JPEG/PNG `> 2 MB` | Rejected with `"Image is too large (maximum 2 MB)."` | | |
| 7e | No image attached | Create and view a resource without an image (or click remove image on edit) | Card and details view render cleanly with no image box and no broken image icon | | |
| 8a | Logout | Click **Log out** in the dashboard sidebar | Flash `"You have been logged out."`, redirected to `/library`, navbar shows **Log in** / **Register** | | |
| 8b | Protected UI routes | While logged out, open `/dashboard`, `/my`, `/resources/new`, or `/resources/1/edit` | Redirected to `/login` with `"Please log in or register to share and manage study resources."` | | |
| 8c | Protected API routes | Send `POST /api/resources` or `GET /api/resources/mine` without session cookie | `401` `"Please log in to do that."` | | |
| 9 | Missing / invalid ID | Visit `/resources/99999`, `/resources/abc`, or `/unknown-page` | Friendly `"Resource not found"` or `NotFound` page shown | | |
| 10 | Persistence across restart | Restart `study-board/server`, log back in, and browse `/library` & `/my` | All users and resources persist in MySQL (note: restart clears in-memory sessions so re-login is expected) | | |
| 11 | Error safety | Temporarily stop MySQL service and load `/library` | Generic `"Something went wrong. Please try again later."` message; no SQL errors, stack traces, or credentials leaked to browser | | |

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
