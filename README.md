# Interactive Template Builder

## Live Demo

https://interactive-template-builder-ruby.vercel.app/

> Note: Template persistence features (Save, Load and Delete) require the local Express server because templates are stored in a local JSON file.

A simple drag-and-drop template builder built with Vue 3, TypeScript and Pinia.

## Features

### Template Builder

* Add Heading, Text, Button, Image and Divider elements
* Drag and reposition elements on the canvas
* Resize elements
* Edit element properties from the property panel
* Delete elements

### Template Management

* Create a new template
* Save templates
* Load saved templates
* Delete templates
* Export template as JSON
* Import template from JSON

### Keyboard Shortcuts

* Delete / Backspace → Remove selected element
* Arrow Keys → Move selected element by 5px

## Tech Stack

### Frontend

* Vue 3 (Composition API)
* TypeScript
* Pinia
* SCSS
* Vite

### Backend

* Node.js
* Express

### Storage

Templates are stored in a local JSON file. No external database is required.

## Project Structure

```text
src
├── assets
│   └── styles
├── components
│   └── properties
├── composables
├── services
├── stores
├── types
└── views
```

### Main Components

* `BuilderView` → Main builder page
* `Canvas` → Template canvas area
* `TemplateElement` → Element renderer
* `PropertyPanel` → Element property editor
* `TemplatesModal` → Saved template management

### Composables

* `useTemplateManager` → Template CRUD operations
* `useElementInteraction` → Drag and resize logic
* `useKeyboardShortcuts` → Keyboard interactions
* `useNotification` → Notification handling

### Services

* `templateApi` → API communication layer

## Bonus Features

* Import template from JSON
* Keyboard shortcuts for element management
* Component-based property editors

## Installation

Install dependencies:

```bash
npm install
```

Run backend server:

```bash
npm run server
```

Run frontend application:

```bash
npm run dev
```

## Tests

Run tests with:

```bash
npm run test
```

The project includes Jest tests for template store actions.

## Notes

The project focuses on keeping UI components simple by extracting reusable logic into composables and separating API communication into a dedicated service layer.

Templates are persisted in a local JSON file and can be exported or imported as JSON.
