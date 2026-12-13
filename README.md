# Company Resource Management System

Live demo: https://company-resource-management-system.vercel.app

An Angular 17 app that shows a company's departments as an expandable tree table, next to a timeline chart that follows the selected department. Built to practise hierarchical data, recursive operations and shared state between sibling components.

## Features

- Expandable department tree with managers and nested sub-departments
- Recursive search and filtering by department or manager, with automatic expansion of matches
- Add a sub-department through a validated dialog form
- Delete a department and its children
- A month-by-month timeline chart that stays synchronized with the selected node

## Tech stack

- Angular 17 with standalone components
- PrimeNG TreeTable, Angular Material dialogs and snackbar, Bootstrap
- An RxJS BehaviorSubject service holding the shared state between the tree and the chart
- HttpClient loading the dataset from a local JSON file

## Getting started

npm install
npm start

The app runs at http://localhost:4200.

## What I would improve next

- Persist changes to a real backend instead of losing them on refresh
- Replace any types with interfaces for departments and tree nodes
- Real unit tests for the filter, add and delete logic
- Edit an existing department, not only add and delete
