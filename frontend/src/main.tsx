
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { store, persistor } from './store/store';
import App from './App';
import { OfflineIndicator } from './components/OfflineIndicator';
// import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import './index.css';


const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <App />
          <OfflineIndicator />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);

// serviceWorkerRegistration.register();