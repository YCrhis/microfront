import { lazy, Suspense } from 'react'

const Dashboard = lazy(
  () => import('dashboard/Dashboard')
)
const DashboradStats = lazy(
  () => import('dashboard/DashboradStats')
)

function App() {
  return (
    <main>
      <h1>MicroFront Admin</h1>

      <p>Welcome to the Shell application.</p>

      <hr />

      <Suspense fallback={<p>Loading Dashboard...</p>}>
        <Dashboard />
        <DashboradStats/>
      </Suspense>
    </main>
  )
}

export default App
