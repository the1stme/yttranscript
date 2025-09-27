import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { ConvexProvider, ConvexReactClient } from 'convex/react'

// Hardcoded Convex URL instead of using environment variable
const convex = new ConvexReactClient('https://utmost-caribou-645.convex.cloud')

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ConvexProvider client={convex}>
      <App />
    </ConvexProvider>
  </React.StrictMode>,
)
