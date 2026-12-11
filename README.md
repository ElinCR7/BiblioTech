# Sistem De Gestionare A Unei Biblioteci

## Data model
| Field | Type | Notes |
|---|---|---|
| Titlu și autor | text | required, max 100 chars |
| Status lectură | boolean | toggled from the list, default false (În așteptare / Finalizată) |
| Tip ediție | fixed values | Cartonată, Broșată, Digitală |
| Gen literar | relation | Ficțiune, Dezvoltare personală, Tehnic, Istorie |
| Cititor | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Fizica tristeții, în așteptare, broșată
2. Atomic Habits, finalizată, digitală
3. Stăpânul Inelelor, în așteptare, cartonată

## AI usage
| Tool | Used for |
|---|---|
| AI Agent | Generarea mockup-ului HTML și CSS. Ajustarea schemei de culori la turcuaz și roz. |

Details per stage: see the `ai-log/` folder.

## How to run
Open `index.html` in a browser. No build step, no server.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose



## Tabelul de verificare (Checklist)

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L10-L45](https://github.com/ElinCR7/BiblioTech/blob/8be7a3bd3abfa58105d54ad2b6642345717b8468/index.html#L10-L45) | open the page |
| S1-R5 | finished card looks different | [style.css#L108-L111](https://github.com/ElinCR7/BiblioTech/blob/8be7a3bd3abfa58105d54ad2b6642345717b8468/style.css#L108-L111) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L143-L145](https://github.com/ElinCR7/BiblioTech/blob/8be7a3bd3abfa58105d54ad2b6642345717b8468/style.css#L143-L145) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L113-L116](https://github.com/ElinCR7/BiblioTech/blob/8be7a3bd3abfa58105d54ad2b6642345717b8468/style.css#L113-L116) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/8be7a3bd3abfa58105d54ad2b6642345717b8468) | commit history |

## Stage 2: data logic
Plain JavaScript, no DOM. `carti.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html#L61](https://github.com/ElinCR7/BiblioTech/blob/main/index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [carti.js#L2-L6](https://github.com/ElinCR7/BiblioTech/blob/main/carti.js#L2-L6) | read |
| S2-R3 | list, count, search, add, toggle, delete | [carti.js#L64-L78](https://github.com/ElinCR7/BiblioTech/blob/main/carti.js#L64-L78) | console output |
| S2-R4 | add rejects empty name and invalid tag | [carti.js#L81-L82](https://github.com/ElinCR7/BiblioTech/blob/main/carti.js#L81-L82) | last 2 console lines |
| S2-R5 | original array unchanged after add | [carti.js#L71](https://github.com/ElinCR7/BiblioTech/blob/main/carti.js#L71) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-02.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/c4e13033f03a4062788ff4d62bfc66ca42018a74) | commit history |


## Stage 3: Vite and React project
The application was migrated to a React environment using Vite:
The static files from previous stages were moved to a mockup folder.
The data array is temporarily rendered as raw JSON.
Stage 1 styles are preserved and applied through App.css.


| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L10-L17](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L10-L17) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L3-L7](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L3-L7) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-03.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-03.md) | read |
| S3-R7 | commit “Stage 3” pushed | [Commit Github](https://github.com/ElinCR7/BiblioTech/commit/1175bcd37af21bec992a7351361f02e6626ec19b) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
CarteList receives the whole array and renders one card per item
CarteCard receives a single item through props and displays it

### Tabelul de verificare al Etapei 4

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/ElinCR7/BiblioTech/tree/main/frontend/src/components/) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/CarteCard.jsx#L11-L15](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L11-L15) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/CarteList.jsx#L12-L14](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteList.jsx#L12-L14) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/CarteList.jsx#L4-L6](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteList.jsx#L4-L6) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/CarteCard.jsx#L15](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L15) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/a71f5c0cb048c16a624047411955acd392950ace) | commit history |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 6 and stage 10 fix.

### Tabelul de verificare al Etapei 5

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L18](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L18) | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L22-L26](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L22-L26), [CarteCard.jsx#L13-L18](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L13-L18) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L29-L31](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L29-L31), [CarteCard.jsx#L29-L33](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L29-L33) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L41](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L41) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L22-L31](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L22-L31) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L19](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L19), [App.css#L16-L31](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.css#L16-L31) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-05.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/21172aef34a09aa2c5f9f401a8f90b5971429af8) | commit history |

## Stage 6: loading data from a mock API & complete 3D UI customization
The initial data was moved to `frontend/db.json` and is served by `json-server`
on port 3001. All HTTP requests live in `frontend/src/api.js` (reading the base
URL from `VITE_API_URL`), while `App.jsx` loads the list on mount through
`useEffect(..., [])` with a cleanup flag and renders the loading, error, and
success states.

In this stage, the interface was completely customized into an interactive 3D
digital library (**BiblioTech Sanctuary**), featuring:
- **3D Entrance Portal & Wooden Shelves**: Animated 3D doors (`landing-portal`) and interactive 3D books (`CarteCard.jsx`, `CarteList.jsx`) that open on hover to reveal the spine, covers, and inner pages.
- **5 Visual Realms (Themes)**: Turquoise & Pink signature dark theme (`dark`), Warm Parchment (`light`), Astral Observatory (`astral`), Botanical Greenhouse (`botanic`), and Gothic Castle (`gotic`), persisted in `localStorage`.
- **Ambient Audio & Break Music Player**: Web Audio API synthesizer for ambient rain, page-turning rustle on book hover, and magical chimes, plus a dedicated Break Music player (`PLAYLIST_PAUZA`).
- **Interactive Tools & Modals**: 25-minute Pomodoro reading hourglass, two-page Reading Journal modal with progress bar and interactive star rating, Literary Oracle recommender, Collector Certificate card with clipboard sharing, and a new manuscript registration modal.

### Tabelul de verificare al Etapei 6

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | db.json with 5+ items; npm run api on 3001 | [db.json](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/db.json), [package.json](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/package.json) | npm run api, open /carti |
| S6-R2 | api.js reads VITE_API_URL, exports fetchCarti | [api.js#L1-L10](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/api.js#L1-L10) | read |
| S6-R3 | useEffect with [] and ignore; initial state [] | [App.jsx#L29-L31](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L29-L31), [App.jsx#L83-L114](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L83-L114) | F12, Network (one request) |
| S6-R4 | loading, error, and data states + 3D shelves & cards | [App.jsx#L696-L763](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L696-L763), [CarteList.jsx#L1-L24](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteList.jsx#L1-L24), [CarteCard.jsx#L1-L97](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L1-L97) | stop npm run api, refresh; hover 3D books |
| S6-R5 | .env.example committed, .env in .gitignore | [.env.example](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/.env.example), [.gitignore](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/.gitignore) | git status |
| S6-R6 | Complete 3D UI, 5 themes, audio & modals + README + AI log | [App.css#L1-L566](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.css#L1-L566), [App.jsx#L116-L1302](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L116-L1302), [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-06.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-06.md) | test 3D portal, themes, audio, journal & modals |
| S6-R7 | commit "Stage 6" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/fc176ba1779c6bf9b52f74163ea730045552a48a) | commit history |

## Stage 7: form and validation
Books can be added directly from the page using a controlled form (`CarteForm.jsx`) with local validation (required title and author, maximum 100 characters) and inline error messages. Every change (add, toggle, delete) goes through a shared `request` helper in `frontend/src/api.js` to the API before updating the React state, so all modifications persist across page reloads. The `tw.json` file and all required `data-testid` attributes were added for automated verification.

### Tabelul de verificare al Etapei 7

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [CarteForm.jsx#L1-L150](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteForm.jsx#L1-L150) | read |
| S7-R2 | empty title shows an error, nothing is sent | [CarteForm.jsx#L12-L26](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteForm.jsx#L12-L26) (`valideaza`) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx#L398-L402](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L398-L402) (`handleAdd`), [api.js#L1-L42](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/api.js#L1-L42) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx#L404-L423](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L404-L423) (`handleToggle`, `handleDelete`) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [CarteForm.jsx#L19-L49](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteForm.jsx#L19-L49) | `--delay 3000`; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/ElinCR7/BiblioTech/blob/main/tw.json), [CarteCard.jsx#L1-L120](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L1-L120), [CarteList.jsx#L1-L35](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteList.jsx#L1-L35) | `querySelectorAll` in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-07.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/72bc7b8150cd882518a3fb3af5d73ea79fbe78fe) | 


## Stage 8: routing and detail page
The application is now structured behind React Router (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `NavLink`, `Link`, `useParams`) with a shared `Layout` (`Layout.jsx`) and four views: the main 3D library (`CartiPage.jsx` at `/`), a detail page (`CarteDetaliuPage.jsx` at `/carti/:id`) that fetches a single book from the API and handles refresh and missing IDs, an about page (`DesprePage.jsx` at `/despre`), and a 404 page (`NotFoundPage.jsx` at `*`). Shared theme variables and common classes stay in `frontend/src/index.css`, while all component and page styles are modularized into `.module.css` files.

### Tabelul de verificare al Etapei 8

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx#L1-L25](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L1-L25), [Layout.jsx#L1-L65](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/Layout.jsx#L1-L65) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [CarteCard.jsx#L34-L42](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L34-L42), [CarteDetaliuPage.jsx#L1-L82](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/CarteDetaliuPage.jsx#L1-L82) | click a book title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [CarteDetaliuPage.jsx#L12-L50](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/CarteDetaliuPage.jsx#L12-L50), [api.js#L1-L48](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/api.js#L1-L48) | refresh `/carti/1`, open `/carti/999` |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx#L1-L25](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/App.jsx#L1-L25), [NotFoundPage.jsx#L1-L11](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/NotFoundPage.jsx#L1-L11) | open `/ceva` |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles | [index.css#L1-L185](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/index.css#L1-L185), [components](https://github.com/ElinCR7/BiblioTech/tree/main/frontend/src/components), [pages](https://github.com/ElinCR7/BiblioTech/tree/main/frontend/src/pages) | read |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/carti/:id` | [Layout.jsx#L25-L35](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/Layout.jsx#L25-L35), [CarteCard.jsx#L23-L42](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteCard.jsx#L23-L42), [CarteForm.jsx#L49-L150](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/components/CarteForm.jsx#L49-L150), [CarteDetaliuPage.jsx#L33-L57](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/CarteDetaliuPage.jsx#L33-L57), [NotFoundPage.jsx#L5-L9](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/NotFoundPage.jsx#L5-L9) | `querySelector` in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-08.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/57d7c4d97c2e9c83c4d80f8118a6d78c8d6ae9e0)(https://github.com/ElinCR7/BiblioTech/commit/58dcd382aecb002b89b863bbea286948831dbceb) | commit history |



## Stage 9: own backend

json-server is gone. The API is an Express server in `backend/`, with REST
routes, server-side validation and CORS. Data is still kept in memory and
resets on restart.

## How to run

```bash
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173

### API test commands (curl)
```Bash
curl -s -w ' -> %{http_code}\n' http://localhost:3001/carti
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/carti -H "Content-Type: application/json" -d '{"titluAutor":"Din curl - Test","format":"Bro\u0219at\u0103","gen":"SF","rating":5}'
curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/carti -H "Content-Type: application/json" -d '{"titluAutor":""}'
curl -s -w ' -> %{http_code}\n' http://localhost:3001/carti/999
curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/carti/74
```
### Tabelul de verificare al Etapei 9

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [backend/package.json#L1-L19](https://github.com/ElinCR7/BiblioTech/blob/main/backend/package.json#L1-L19), [server.js#L1-L6](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/server.js#L1-L6) | run it, open `/health` |
| S9-R2 | all five routes answer with the right codes | [carti.js#L75-L130](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/routes/carti.js#L75-L130) | `curl` commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js#L1-L70](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/validation.js#L1-L70) | `POST` with empty title |
| S9-R4 | React app works with `json-server` removed | [frontend/package.json#L1-L30](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/package.json#L1-L30), [api.js#L1-L15](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/api.js#L1-L15) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js#L1-L26](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/app.js#L1-L26) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/f57db3b71a75f824670a7257c76090b861d7fcb2)| commit history |

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker. Data lives in three tables (`users`, `genuri`, `carti`), with foreign keys, parameterized queries and a `LEFT JOIN` that brings the genre name with every book. Editing and deleting are available on the detail page.

```bash
cp .env.example .env
docker compose up -d
```
### Tabelul de verificare al Etapei 10

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L1-L40](https://github.com/ElinCR7/BiblioTech/blob/main/database/schema.sql#L1-L40) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L1-L25](https://github.com/ElinCR7/BiblioTech/blob/main/docker-compose.yml#L1-L25) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [carti.js#L8-L13](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/routes/carti.js#L8-L13) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [CarteDetaliuPage.jsx#L1-L140](https://github.com/ElinCR7/BiblioTech/blob/main/frontend/src/pages/CarteDetaliuPage.jsx#L1-L140) | try each |
| S10-R5 | no SQL built from client values | [carti.js#L1-L105](https://github.com/ElinCR7/BiblioTech/blob/main/backend/src/routes/carti.js#L1-L105) | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root | [.gitignore](https://github.com/ElinCR7/BiblioTech/blob/main/.gitignore), [backend/.env.example](https://github.com/ElinCR7/BiblioTech/blob/main/backend/.env.example) | repo file list |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | [docker-compose.yml](https://github.com/ElinCR7/BiblioTech/blob/main/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-10.md](https://github.com/ElinCR7/BiblioTech/blob/main/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/75a37ffca2bc259319cc8d8b61fc4658657eb0c9) | commit history |

## Stage 11: authentication

Register and login with hashed passwords (`bcryptjs`, cost 10) and JWT (`jsonwebtoken`). Every book belongs to a user (`user_id`), and the user id always comes from the verified token (`req.user.id`), never from the request body or query parameters. Demo accounts: `cristiano@bibliotech.ro` (`CristianoRonaldo`, 39 books) and `elin@bibliotech.ro` (`DogaruElin`, 26 books), password `parola123`.

### Tabelul de verificare al Etapei 11

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L28-L55](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/routes/auth.js#L28-L55) | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L58-L75](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/routes/auth.js#L58-L75) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L20](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/app.js#L20), [middleware/auth.js#L4-L20](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/middleware/auth.js#L4-L20) | `curl` without header |
| S11-R4 | two users see different lists | [routes/carti.js#L43-L49](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/routes/carti.js#L43-L49) (`req.user.id`) | log in as CristianoRonaldo, then DogaruElin |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/carti.js#L29-L41](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/routes/carti.js#L29-L41) (`loadCarte`) | `curl` with CristianoRonaldo's token on DogaruElin's id |
| S11-R6 | `user_id` comes only from `req.user.id` | [routes/carti.js#L1-L101](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/backend/src/routes/carti.js#L1-L101) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L11-L25](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/frontend/src/auth/AuthContext.jsx#L11-L25) | refresh, then `Ieșire` |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/ElinCR7/BiblioTech/blob/main/README.md), [ai-log/etapa-11.md](https://github.com/ElinCR7/BiblioTech/blob/ea81e2d9e2c40b20222f2111cdbbf2811656ab13/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Commit GitHub](https://github.com/ElinCR7/BiblioTech/commit/ea81e2d9e2c40b20222f2111cdbbf2811656ab13) | commit history |
