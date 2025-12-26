import { useAuth } from "./AuthContext"

export const Dashboard = () => {
  const { user, login } = useAuth()

  if (!user) {
    return (
      <button
        onClick={() =>
          login({
            id: 1,
            name: "Suhas",
            email: "suhas@email.com",
          })
        }
      >
        Login
      </button>
    )
  }

  return <h2>Dashboard for {user.name}</h2>
}
