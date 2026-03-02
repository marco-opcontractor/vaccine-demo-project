# 💉 Vaccine Immunization Manager

A React-based web application for managing patient records and tracking immunization history. Built as a training project to demonstrate core React concepts including component composition, props/event-driven data flow, application state management, and Tailwind CSS styling.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Component Architecture](#component-architecture)
- [Getting Started](#getting-started)
- [Key React Concepts Demonstrated](#key-react-concepts-demonstrated)

---

## Overview

The Vaccine Immunization Manager allows clinic staff to:

- Create and manage patient records with demographic information
- Record vaccines administered to each patient with dates
- Toggle immunization indication flags per patient (e.g., Synagis Indicated, PPV Indicated)
- View an immunization forecast showing overdue and upcoming vaccines per patient
- Delete patients from the system

---

## Features

| Feature                   | Description                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------- |
| **Patient Sidebar**       | Lists all patients with name and birth date; highlights the currently selected patient |
| **Add New Patient**       | Form with validation — first name, last name, gender, birth date, evaluation date      |
| **Patient Detail View**   | Displays demographics, recorded vaccines, and immunization flags                       |
| **Vaccines Form**         | Add/remove vaccines with date; toggle clinical indication checkboxes                   |
| **Immunization Forecast** | Modal popup showing vaccine schedule grouped by family (Hep B, DTaP, Polio, etc.)      |
| **Validation Modal**      | Triggered on incomplete form submission; rendered via React Portal                     |

---

## Tech Stack

| Technology                 | Version | Purpose                        |
| -------------------------- | ------- | ------------------------------ |
| **React**                  | 19.x    | UI library and component model |
| **Vite**                   | 4.x     | Build tool and dev server      |
| **Tailwind CSS**           | 3.x     | Utility-first CSS styling      |
| **PostCSS / Autoprefixer** | —       | CSS processing pipeline        |
| **ESLint**                 | 8.x     | Code quality and linting       |

---

## Project Structure

```
vaccine-demo-project/
├── index.html                  # HTML shell — includes #modal-root portal anchor
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root component — owns all shared state
    ├── index.css               # Tailwind CSS imports
    ├── assets/
    │   └── no-users.png
    └── components/
        ├── PatientSidebar.jsx      # Patient list + Add button
        ├── NoPatientSelected.jsx   # Welcome / empty state screen
        ├── AddNewPatient.jsx       # New patient form
        ├── SelectedPatient.jsx     # Patient detail view (composes Vaccines + Modal)
        ├── Vaccines.jsx            # Immunization flags + vaccine entry form
        ├── ForecastDisplay.jsx     # Vaccine schedule forecast grid
        ├── Modal.jsx               # Reusable modal (forwardRef + Portal)
        ├── Button.jsx              # Reusable styled button
        ├── Input.jsx               # Reusable input (forwardRef)
        └── ImmunizationSection.jsx # Immunization/disease table (used in NewPatient)
```

---

## Component Architecture

```
App
├── PatientSidebar         ← receives: patients[], onSelectPatient, onStartAddPatient
│   └── Button
├── NoPatientSelected      ← shown when selectedPatientId === undefined
│   └── Button
├── AddNewPatient          ← shown when selectedPatientId === null
│   ├── Modal (validation)
│   └── Input (forwardRef)
└── SelectedPatient        ← shown when selectedPatientId === <id>
    ├── Modal (forecast)   ← opened via useImperativeHandle ref
    │   └── ForecastDisplay
    └── Vaccines           ← receives: initialFlags, initialVaccines, onSave
```

**State ownership:**

| State                            | Owner              | Description                                                |
| -------------------------------- | ------------------ | ---------------------------------------------------------- |
| `patientState.patients`          | `App`              | Array of all patient records                               |
| `patientState.selectedPatientId` | `App`              | `undefined` = none, `null` = adding, `<id>` = selected     |
| `flags`, `vaccines` (form)       | `Vaccines`         | Local form state; resets via `useEffect` on patient switch |
| `gender`                         | `AddNewPatient`    | Controlled radio-button group                              |
| Modal open/close                 | `Modal` (internal) | Exposed to parent via `useImperativeHandle`                |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd vaccine-demo-project

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Script     | Command           | Description                          |
| ---------- | ----------------- | ------------------------------------ |
| Dev server | `npm run dev`     | Starts Vite dev server with HMR      |
| Build      | `npm run build`   | Produces optimized production bundle |
| Preview    | `npm run preview` | Serves the production build locally  |
| Lint       | `npm run lint`    | Runs ESLint across all JS/JSX files  |

---

## Key React Concepts Demonstrated

### 1. Component Composition

The app is split into 10 focused components. `App.jsx` renders no UI of its own — it composes the layout by selecting which child to display based on state.

### 2. Props and Event Handlers (Data Flow)

- **Data flows down** via props: `App` passes `patients[]` and the selected patient object to child components.
- **Events flow up** via callbacks: children call `onSelectPatient`, `onSavePatient`, `onSave`, etc. to notify `App` of user actions.

### 3. Application State Management

- A single `patientState` object in `App` drives the entire application view.
- `selectedPatientId` uses three distinct values (`undefined`, `null`, ID) as a simple state machine for which view to show.
- `Vaccines` demonstrates **local vs. shared state**: it owns form state locally but lifts the saved result up to `App`.

### 4. Tailwind CSS Styling

All styling is done with Tailwind utility classes directly in JSX. Responsive breakpoints (`md:`, `lg:`), conditional class strings, and hover/focus states are all handled inline with no separate CSS files.

### 5. Advanced React Patterns

- **`forwardRef` + `useImperativeHandle`** — `Modal` and `Input` expose imperative APIs to parent components.
- **React Portals** — `Modal` renders to `#modal-root` outside the component tree to avoid stacking context issues.
- **`useEffect` for state synchronization** — `Vaccines` resets its local form state when the selected patient changes.

---

## Notes

- `NewPatient.jsx` is a legacy component kept in the codebase but replaced by `AddNewPatient.jsx` in the current app flow.
- Patient IDs are generated with `Math.random()` — suitable for demo purposes only.
- `ForecastDisplay` uses static demo data; in production this would be driven by the patient's actual immunization record.
