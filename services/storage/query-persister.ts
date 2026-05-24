import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';

export const queryPersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'weather-track.rq-cache.v1',
  throttleTime: 1000,
});

export const QUERY_CACHE_MAX_AGE = 24 * 60 * 60 * 1000;
