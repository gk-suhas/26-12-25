import { useAuth } from "./AuthContext"

export const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav>
      {user ? (
        <>
          <span>Welcome, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <span>Not logged in</span>
      )}
    </nav>
  )
}
