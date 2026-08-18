# Spendly

Spendly is a responsive personal finance tracker built with React, JavaScript, Vite, CSS and LocalStorage.

## Features

* Overview with balance, monthly income, spending and budget
* Transaction CRUD
* Search and filtering
* Custom expense categories
* Weekly spending chart
* Light and dark themes
* Currency display and conversion for USD, EUR, BYN and RUB
* NBRB exchange-rate loading with a local fallback
* LocalStorage persistence
* Responsive desktop, tablet and mobile layouts
* Flexible amount input with `.` or `,` as the decimal separator

## Stack

* React
* JavaScript
* Vite
* CSS
* LocalStorage
* Vitest
* React Testing Library

## Installation

```bash
npm install
npm run dev
```

## Currency behavior

Spendly supports USD, EUR, BYN and RUB display currencies and converts stored transaction values using NBRB exchange rates.

If the latest rates cannot be loaded, the app uses a local fallback rate snapshot.

Existing legacy GBP transactions remain convertible for backward compatibility, although GBP is not available as a selectable UI currency.

## LocalStorage

Spendly stores transactions, monthly budgets, custom categories, theme preferences, selected display currency and cached exchange-rate data in the browser.

## Tests

The project includes 37 tests covering application behavior and utility logic.

```bash
npm test
```
