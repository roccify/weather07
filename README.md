# 🌍 Global Weather Dashboard

Real-time weather monitoring for 44 cities worldwide, powered by the Weather.com (Wunderground) API.

![Weather Dashboard](https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Features

- **44 Global Cities**: Monitor weather across Europe, Americas, Asia, and Oceania
- **Real-time Data**: Powered by Weather.com/Wunderground API
- **ICAO Stations**: Uses official airport weather stations (KATL, EHAM, ZBAA, etc.)
- **Dual Units**: US cities display Fahrenheit (with Celsius below), rest of world shows Celsius
- **Auto-refresh**: Updates every 5 minutes
- **Search & Filter**: Filter by region or search by city name
- **Responsive Design**: Works on desktop and mobile

## Cities Covered

| Region | Cities |
|--------|--------|
| **Europe** | Amsterdam, Ankara, Helsinki, Istanbul, London, Madrid, Milan, Moscow, Munich, Paris, Warsaw |
| **Americas** | Atlanta, Austin, Buenos Aires, Chicago, Dallas, Denver, Houston, Los Angeles, Mexico City, Miami, NYC, Panama City, São Paulo, San Francisco, Seattle, Toronto |
| **Asia** | Beijing, Busan, Chengdu, Chongqing, Hong Kong, Jakarta, Kuala Lumpur, Lucknow, Seoul, Shanghai, Shenzhen, Singapore, Taipei, Tel Aviv, Tokyo, Wuhan |
| **Oceania** | Wellington |

## Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Styling**: CSS with custom properties
- **API**: Weather.com / Wunderground
- **Deployment**: Vercel

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/weather-dashboard.git
cd weather-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/weather-dashboard)

Or manually:

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy (no configuration needed)

## API Reference

The dashboard uses the Weather.com API:

```
# Forecast (5 days)
GET https://api.weather.com/v3/wx/forecast/daily/5day
  ?geocode={lat},{lon}
  &format=json
  &units=m
  &language=en-US
  &apiKey={API_KEY}

# Historical observations
GET https://api.weather.com/v1/geocode/{lat}/{lon}/observations/historical.json
  ?apiKey={API_KEY}
  &units=m
  &startDate=YYYYMMDD
  &endDate=YYYYMMDD
```

## Project Structure

```
weather-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── WeatherDashboard.astro
│   │   └── Footer.astro
│   ├── data/
│   │   └── cities.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## License

MIT

---

Built for Polymarket Weather Bot integration.
