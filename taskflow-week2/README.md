# TaskFlow

A Kanban board built with HTML, CSS and vanilla JavaScript.

## Features (Week 2)
- Add tasks with a priority (empty titles are ignored)
- Move tasks between To Do, Doing and Done
- Delete tasks after confirmation
- Double-click a title to edit it
- Column counts update automatically

## How it works
All tasks live in one `tasks` array. Every change updates the array and calls `render()`, which rebuilds the board. A single click listener handles all card buttons (event delegation).

## Run it
Open `index.html` in a browser. Tasks reset when the page is refreshed.
