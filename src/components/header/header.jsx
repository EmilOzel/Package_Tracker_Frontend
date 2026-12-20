import './header.css'

function Header({ loggedIn, logout }) {
  return (
    <header className="header">
      <h1>Package Delivery Tracker</h1>

      {loggedIn && (
        <button onClick={logout}>Log ud</button>
      )}
    </header>
  )
}

export default Header