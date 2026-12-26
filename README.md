# StudyHub
 
A web app for organizing courses, keeping track of upcoming work and monitoring grades throughout the semester.
 
**Open demo:** https://amani-g12.github.io/StudyHub/
 
## Why I built it
 
In first year I jumped between different places to keep track of assignments, tasks and exams, and pulled out a calculator whenever I wanted to know how I was doing in a course. I wanted one place to see what's coming up and understand my progress.
 
## Features
 
- Organize courses, each with its own colour
- Track assignments, tasks and exams
- Filter assignments by course, status and priority
- See your grade so far, marks earned and remaining course weight
- Add bonus marks, and record grades over 100% 
- View assignments and exams on a monthly calendar
- Sync assignments and exams to Google Calendar
- Light and dark mode
 
## Screenshots
 
### Course grade summary
![Course grade summary](screenshots/course.png)
 
### Dashboard
![Dashboard](screenshots/dashboard.png)
 
### Calendar
![StudyHub calendar](screenshots/calendar.png)
 
### Google Calendar sync
![Events synced to Google Calendar](screenshots/google-calendar.png)
 
## Built with
 
- HTML, CSS and JavaScript (ES modules), with no framework
- `localStorage` for saving data
- Google Identity Services and the Google Calendar API
 
## How to use it
 
There are two ways. It's up to you.
 
### Option 1: Use it online (easiest)
 
Open **https://amani-g12.github.io/StudyHub/**. There is nothing to download or install.
 
### Option 2: Run your own copy
 
This is for people who want to look at the code or change it. You'll need [Python](https://www.python.org/downloads/) installed.
 
1. On this page, click the green **Code** button, then **Download ZIP**, and unzip it. (Can also clone the repository if you use Git)
2. Open a terminal (Command Prompt on Windows) in the folder that contains `index.html`.
3. Type this and press Enter:
   ```
   python -m http.server 8000
   ```
   If that doesn't work, try `python3` or `py` in place of `python`.
4. Open `http://localhost:8000` in your browser. Keep the terminal open while you use the app.
 
Opening `index.html` by double-clicking it won't work.

## Getting started
 
1. StudyHub opens with sample courses so you can explore. Delete the sample assignments, exams, tasks and courses when you're ready. Deleting a course does not delete its work, so remove that separately.
2. Add your courses on the **Courses** page.
3. Add assignments on the **Assignments** page, exams on the **Calendar** page and tasks on the **Dashboard**.
4. Enter your grades as you get them, then click a course to see how you're doing.
 
## Google Calendar sync
 
Click **Sync to Google Calendar** on the Calendar page. Events are added to a separate "StudyHub" calendar.
 
- Syncing is manual and one-way, from StudyHub to Google Calendar
- Each course keeps its own colour in Google Calendar, using event labels
- Exams are assumed to last 2 hours
- Access may be limited while the app is not verified by Google
 
To use your own Google Cloud project:
 
1. Enable the Google Calendar API.
2. Create an OAuth client ID for a web application.
3. Add your site's address under **Authorized JavaScript origins**.
4. Set `GOOGLE_CLIENT_ID` and `TIME_ZONE` at the top of `js/google-calendar.js`.
 
## Project structure
 
```
js/
├── main.js              entry point and navigation
├── state.js             saved data
├── demo.js              sample data
├── router.js            keeps you on the current page
├── google-calendar.js   sync logic, client ID and time zone
├── modal.js, theme.js, utils.js, dom.js
└── views/               one file per screen or feature
```
 
## Data and privacy
 
Your courses and grades are saved in your browser's `localStorage`. There is no StudyHub server. If you sync, assignment and exam details are sent to your Google Calendar.
 
