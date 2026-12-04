# Weather Around Us

Public project repository: https://github.com/prabesh117357-ux/weather-around-us-react

A small, responsive multi-page weather app built with React, Vite, and React Router. It fetches current conditions and a five-day outlook from Open-Meteo for six cities. The city and Celsius/Fahrenheit preference are saved in browser local storage.

## API choice

The app uses the Open-Meteo Forecast API (`https://api.open-meteo.com/v1/forecast`). It accepts latitude and longitude and returns current weather and daily forecast data as JSON. This project does not need an API key. See the [Open-Meteo documentation](https://open-meteo.com/en/docs).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`; `npm run preview` serves that build locally.

## Environment variables

None are required. The app calls the public Open-Meteo endpoint directly from the browser.

## Pages

- `/` weather dashboard with city selection, current conditions, and a five-day outlook.
- `/about` short explanation of the app stack.
- `/contact` accessible demo form with explicitly associated labels. It does not send messages.

## Project folders

```text
src/
  api/          Open-Meteo request and weather-code labels
  components/   shared navigation and weather display
  data/         supported city coordinates
  pages/        Home, About, Contact, and not-found views
```
