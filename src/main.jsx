import React from 'react'
import ReactDOM from 'react-dom/client'

import { MantineProvider } from '@mantine/core'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import '@mantine/core/styles.css'
import './index.css'

import App from './App'

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <MantineProvider>

      <BrowserRouter>

        <Routes>

          {/* LANDING PAGE */}
          <Route
            path="/"
            element={<App />}
          />

        </Routes>

      </BrowserRouter>

    </MantineProvider>
  </React.StrictMode>
)