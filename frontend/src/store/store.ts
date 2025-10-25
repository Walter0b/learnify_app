
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import coursesReducer from './slices/coursesSlice';
import lessonsReducer from './slices/lessonsSlice';
import userProgressReducer from './slices/userProgressSlice';
import offlineReducer from './slices/offlineSlice';


const persistConfig = {
    key: 'root',
    version: 1,
    storage,
    whitelist: ['userProgress', 'courses', 'lessons', 'offline'],
};

const rootReducer = combineReducers({
    courses: coursesReducer,
    lessons: lessonsReducer,
    userProgress: userProgressReducer,
    offline: offlineReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
