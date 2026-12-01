
import { lazy, Suspense } from 'react'

import {
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import AppLayout from './components/AppLayout'

const Dashboard = lazy(
  () => import('dashboard/Dashboard')
)
const UserList = lazy(
  () => import('user/UserList')
)

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<p>Loading Dashboard...</p>}>
              <Dashboard />
            </Suspense>
          }
        />

        <Route
          path="/users"
          element={<Suspense fallback="Loading..."><UserList/></Suspense>}
        />
      </Route>

      <Route
        path="*"
        element={<h1>404 - Page not found</h1>}
      />
    </Routes>
  )
}

export default App
