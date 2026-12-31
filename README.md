# TaskFlow: Kanban Board (Week 2)

An interactive Kanban board built with HTML, CSS and vanilla JavaScript.

## Features
- Three columns: To Do, In Progress and Done
- Add tasks with a title, priority and due date (empty titles are ignored)
- Move tasks between columns in both directions with the arrow buttons
- Delete tasks after a confirmation prompt
- Double-click a task title to edit it (stretch goal)
- Column counts update automatically
- Priority colours managed with CSS variables
- Columns stack on screens narrower than 700px

## How it works
All tasks live in one `tasks` array. Every change updates the array and then calls `render()`, which clears each column and redraws the cards from the data. One click listener on the board (event delegation) handles the move and delete buttons for every card.

## Run it
Open `index.html` in a browser. Tasks reset when the page is refreshed.

## Next
Week 3: coming soon.

## Internship

This project was built during the remote [web development internship](https://www.skill-me-intern.in/internships/full-stack-web-development?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe web development internship](https://img.shields.io/static/v1?label=SkillMe&message=web%20development%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=3766)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=3766
