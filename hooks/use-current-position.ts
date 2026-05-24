import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';

export type PositionStatus = 'idle' | 'requesting' | 'granted' | 'denied' | 'error';

export type Position = {
  lat: number;
  lon: number;
  label?: string;
};

type Result = {
  status: PositionStatus;
  position: Position | null;
  error: string | null;
  request: () => Promise<Position | null>;
};

export function useCurrentPosition(autoRequest = true): Result {
  const [status, setStatus] = useState<PositionStatus>('idle');
  const [position, setPosition] = useState<Position | null>(null);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(async (): Promise<Position | null> => {
    setStatus('requesting');
    setError(null);
    try {
      const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
      if (permStatus !== 'granted') {
        setStatus('denied');
        return null;
      }
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const next: Position = { lat: loc.coords.latitude, lon: loc.coords.longitude };
      try {
        const places = await Location.reverseGeocodeAsync({
          latitude: next.lat,
          longitude: next.lon,
        });
        if (places[0]) {
          const p = places[0];
          next.label = p.city ?? p.subregion ?? p.region ?? p.name ?? undefined;
        }
      } catch {
        // reverse geocode best-effort
      }
      setPosition(next);
      setStatus('granted');
      return next;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown location error');
      setStatus('error');
      return null;
    }
  }, []);

  useEffect(() => {
    if (autoRequest) {
      void request();
    }
  }, [autoRequest, request]);

  return { status, position, error, request };
}
