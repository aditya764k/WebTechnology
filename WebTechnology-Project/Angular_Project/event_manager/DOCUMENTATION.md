# Task Manager Application - Project Documentation

This document outlines the complete architectural overhaul, bug fixes, and feature additions made to transform the initial "Event Manager" boilerplate into a fully functional, premium **Task Manager** application.

It also highlights the core **Angular Concepts** utilized throughout the development process.

---

## 1. Project Overhaul & Bug Fixes

### Resolving Build & SSR Errors
- **The Problem:** The initial application failed to build due to missing components (`CompletedComponent`), incorrect route exports, and standalone component configuration issues (e.g., using `BrowserModule` inside a standalone `AppComponent`). Additionally, Server-Side Rendering (SSR) caused crashes because `localStorage` was being accessed in the Node.js backend where it doesn't exist.
- **The Solution:** 
  - We properly exported the `Routes` array and corrected all missing component imports.
  - We swapped `BrowserModule` for `CommonModule` in the standalone `AppComponent`.
  - We added `typeof localStorage !== 'undefined'` checks inside the `TaskService` to make it SSR-safe.
  - We added `withFetch()` to `provideHttpClient()` in `app.config.ts` to optimize backend HTTP requests and clear the `NG02801` warning.

### Complete UI Redesign (Premium "Dark Glass" Aesthetic)
- **The Problem:** The UI was heavily cluttered with leftover boilerplate (event lists, JSONPlaceholder API tables) and lacked any modern styling or a functional navigation bar.
- **The Solution:** 
  - We removed all irrelevant test code.
  - We introduced a modern **Glassmorphism Theme** (`backdrop-filter: blur`, translucent surfaces, deep slate backgrounds, and vibrant indigo gradients).
  - We converted mundane lists into interactive, elevated task cards with hover animations.
  - We restored the **User Profile** block, transforming it into a beautifully designed, personalized welcome widget at the top of the dashboard.

---

## 2. Angular Concepts Implemented

Here is a detailed breakdown of the Angular concepts used to build and fix this application:

### A. Standalone Components
* **Concept:** Since Angular 14+ (and default in 19+), components can be "standalone", meaning they don't need to be declared in an `NgModule`. They directly import their dependencies.
* **How we used it:** Every component (`App`, `Navbar`, `Dashboard`, `TaskForm`, `TaskList`, `UserProfile`, `Completed`) is decorated with `standalone: true`. 
* **Example:** `TaskFormComponent` directly imports `[FormsModule]` in its `@Component` decorator instead of relying on a global `app.module.ts`.

### B. Routing & Navigation
* **Concept:** Angular Router enables navigation from one view to another as users perform application tasks.
* **How we used it:** 
  - **Configuration:** We defined paths (`/` and `/completed`) in `app.routes.ts`.
  - **Router Outlet:** Used `<router-outlet>` in `app.html` as the placeholder where the routed components (`Dashboard` or `Completed`) are inserted.
  - **Router Links:** Used `routerLink` in the `Navbar` to navigate without reloading the page, and `routerLinkActive="active"` to highlight the current page with premium glowing styles.

### C. Services and Dependency Injection (DI)
* **Concept:** Services are used to share logic and data across multiple components. Dependency Injection provides instances of these services where needed.
* **How we used it:** 
  - We used `TaskService` (`@Injectable({ providedIn: 'root' })`) to manage the state of tasks (adding, deleting, toggling, and saving to `localStorage`). 
  - This service is *injected* into the `constructor` of `TaskFormComponent` and `TaskListComponent` so they share the exact same task data globally.

### D. Data Binding
Data binding is how the component's TypeScript class communicates with the HTML template. We used all forms of data binding:

1. **Interpolation (`{{ }}`)**
   - **Usage:** Displaying dynamic text. 
   - **Example:** `{{ task.title }}` in the task list, or `{{ studentName }}` in the User Profile.

2. **Property Binding (`[ ]`)**
   - **Usage:** Setting the value of an HTML element property.
   - **Example:** `[src]="profileImg"` in the User Profile, or disabling the submit button when the input is empty `[disabled]="!title.trim()"`.

3. **Event Binding (`( )`)**
   - **Usage:** Listening for DOM events (clicks, keystrokes) and calling a method in the component.
   - **Example:** `(click)="addTask()"` on the button, or `(keyup.enter)="addTask()"` to submit the form by pressing the Enter key.

4. **Two-Way Data Binding (`[( )]`)**
   - **Usage:** Synchronizing data between the UI and the component simultaneously. Requires `FormsModule`.
   - **Example:** `[(ngModel)]="title"` in the `TaskForm`. Typing in the input instantly updates the `title` variable in TypeScript, and clearing the variable in TypeScript instantly clears the input field.

### E. Directives
Directives modify the structure or behavior of the DOM.

1. **Structural Directives (`*ngIf`, `*ngFor`)**
   - **Usage:** Altering the DOM layout by adding or removing elements.
   - **Example:** `*ngFor="let task of tasks"` is used to loop through the tasks array and render a card for each one. `*ngIf="tasks.length === 0"` is used to show the graphical "Empty State" only when there are no tasks.

2. **Attribute Directives**
   - **Usage:** Changing the appearance or behavior of an element.
   - **Example:** `[class.completed]="task.completed"` conditionally applies the CSS class `.completed` (which makes it transparent and adds a green border) if the task is finished. `[style.textDecoration]="... 'line-through'"` adds the strikethrough effect.

### F. Component Interaction (`@Input()`)
* **Concept:** Passing data from a parent component down to a child component.
* **How we used it:** 
  - We added `@Input() filter: 'all' | 'completed' = 'all';` to the `TaskListComponent`.
  - The `Dashboard` calls `<app-task-list>` (defaults to 'all').
  - The `Completed` page calls `<app-task-list filter="completed"></app-task-list>`. The component reads this input and automatically filters the `taskService.tasks` array before displaying them in the HTML.

### G. Server-Side Rendering (SSR) Awareness
* **Concept:** Code runs on a Node.js server before hitting the browser. Browser-specific APIs like `window`, `document`, or `localStorage` will crash the server if accessed unconditionally.
* **How we used it:** We wrapped local storage logic in `if (typeof localStorage !== 'undefined')` to ensure the Angular Universal engine doesn't crash during the initial render.
