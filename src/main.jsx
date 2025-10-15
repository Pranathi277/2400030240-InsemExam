import React from 'react'
import ReactDOM from 'react-dom/client'
// Note: We import AttendanceTracker here since it's the default export from App.jsx
import AttendanceTracker from './App.jsx' 
import './index.css' // Import global styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AttendanceTracker />
  </React.StrictMode>,
)