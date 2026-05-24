# Weather Track

A polished, offline-capable weather app built with Expo SDK 54, expo-router, and react-query. Targets the Google Play Store.

## Features

- Current conditions with condition-driven gradient backgrounds (day / night variants)
- 24-hour hourly strip + 3-day forecast (WeatherAPI free tier max)
- Air Quality (US EPA), UV index, wind compass, sun arc, severe weather alerts
- Multi-location swipeable pager with persistent saved cities
- City autocomplete search via WeatherAPI
- Unit prefs (°C/°F, km/h / mph / m/s, mm/in, hPa/inHg)
- Light / Dark / System theme override
- Offline cache (react-query + AsyncStorage) with "Updated X ago" + offline pill
- Local notifications: morning summary, rain-soon alert, severe weather alerts
- Haptics on key interactions, Reanimated entrance + page-dot animations
- Onboarding flow on first launch

## Tech

Expo SDK 54 · React 19.1 · React Native 0.81 · expo-router · @tanstack/react-query (+ persist) · zustand · react-native-reanimated · react-native-svg · @shopify/flash-list · dayjs · expo-location · expo-notifications · expo-linear-gradient · expo-haptics · @react-native-community/netinfo

## Setup

```bash
npm install
```

Create `.env` (gitignored):

```
EXPO_PUBLIC_WEATHER_API_KEY=your_weatherapi_com_key
```

Sign up free at https://www.weatherapi.com/signup.aspx — 1M calls/month, commercial use OK.

## Run

```bash
npx expo start
# press a for Android, i for iOS simulator (mac), w for web
```

## Build for Play Store

1. Install EAS CLI: `npm i -g eas-cli`
2. Login: `eas login`
3. Configure project: `eas init` (creates project ID)
4. Update `app.json` `extra.eas.projectId` if not auto-populated
5. Build production AAB:
   ```bash
   eas build -p android --profile production
   ```
6. First-time submit: create a Play Console app, generate a service account, save key as `play-service-account.json` (gitignored)
7. Submit:
   ```bash
   eas submit -p android --latest
   ```

Internal testing track first, then promote.

## Play Store checklist

- [ ] App icon: `assets/images/icon.png` 1024×1024 PNG
- [ ] Adaptive icon: foreground 1024×1024 transparent, background solid color, monochrome silhouette
- [ ] Splash: `assets/images/splash-icon.png` 200×200 (current bg `#0B1220`)
- [ ] Feature graphic 1024×500
- [ ] Phone screenshots ≥2 (recommended 5–8)
- [ ] Privacy policy URL (location data must be declared in Data Safety form)
- [ ] Foreground location permission justification in store listing
- [ ] Target SDK matches Play's current minimum (check yearly)
- [ ] App content rating questionnaire
- [ ] Bundle ID `com.weathertrack.app` matches Play Console listing

## Privacy policy required disclosures

- **Location data**: Used to fetch local weather. Sent only to WeatherAPI.com. Not stored remotely.
- **No analytics, no ads, no tracking, no third-party SDKs beyond the weather data API.**
- **Local storage**: Forecast cache, saved cities, settings — device-only, never uploaded.

Host a static page or use a generator (e.g. https://app-privacy-policy-generator.firebaseapp.com/).

## Project layout

```
app/                          expo-router routes
  _layout.tsx                 providers + onboarding gate
  onboarding.tsx              first-run flow
  search.tsx                  city search modal
  (tabs)/
    _layout.tsx               tab bar
    index.tsx                 home pager (GPS + saved cities)
    locations.tsx             saved-cities manager
    settings.tsx              units, theme, notifications, about
components/
  weather/                    all weather UI (cards, banners, pager pieces)
  ui/                         generic ui (segmented, icons)
constants/                    theme, gradients, units, condition mapping
hooks/                        useForecast, useCurrentPosition, useOnlineStatus, ...
lib/                          haptics, dayjs setup
services/
  api/                        WeatherAPI client + types + query keys
  notifications/              handler + manager (schedule, dedupe)
  storage/                    react-query AsyncStorage persister
store/                        zustand stores (active, saved, settings, notifications, onboarding)
```

## License

Private — all rights reserved.
