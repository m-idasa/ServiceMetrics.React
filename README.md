# React Chart Dashboard

A lightweight React-based chart visualization component built with Material UI Charts.  
This project was created as a learning experience focused on rendering and managing different chart types in a reusable way.

---

## Features

- Dynamic chart rendering
  - Line Chart
  - Pie Chart
  - Bar Chart
- Reusable chart container component
- Customizable colors
- Material UI integration
- Simple and extendable architecture

---

## Technologies

- React
- Material UI
- MUI X Charts

---

## Project Structure

```bash
src/
 ├── components/
 │    └── ChartContainer.jsx
 └── ...
```

---

## Example Usage

```jsx
<ChartContainer
  chartType="line"
  data={data}
  colors={['#1976d2']}
/>
```

---

## Supported Chart Types

| Type | Description |
|------|-------------|
| line | Displays trend data over time |
| pie  | Displays proportional data |
| bar  | Displays grouped categorical data |

---

## Purpose of This Project

This project was mainly developed to practice:

- Building reusable React components
- Working with chart libraries
- Managing dynamic UI rendering
- Handling chart configuration patterns

---

## Known Limitations

- Some parts of the component can be optimized for better performance
- Responsive behavior can be improved
- Code structure may be simplified in future refactors

---

## Future Improvements

- Responsive charts
- Memoization and rendering optimization
- Better type safety with TypeScript
- Theme support
- Improved accessibility

---

## Installation

```bash
npm install
```

---

## Run Project

```bash
npm run dev
```

or

```bash
npm start
```

---

## Learning Note

This repository represents part of my learning journey in React and frontend development.  
The goal was not only building charts, but also understanding component design and data visualization concepts.

---

Made with React and MUI Charts.
