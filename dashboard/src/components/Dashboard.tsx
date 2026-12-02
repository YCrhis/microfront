type DashboardProps = {
  user: {
    id: string
    name: string
    department: string
  }
}

function Dashboard({ user }: DashboardProps) {
  return (
    <section>
      <h1>Welcome, {user.name}</h1>

      <p>
        Department: {user.department}
      </p>
    </section>
  )
}

export default Dashboard
