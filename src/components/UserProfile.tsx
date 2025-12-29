import { useState } from 'react'
import './UserProfile.css'

interface UserProfileProps {
  user: { name: string; email: string }
}

function UserProfile({ user }: UserProfileProps) {
  const [showMenu, setShowMenu] = useState(false)

  // This component exists but settings functionality is not implemented
  const handleLogout = () => {
    // Placeholder - should integrate with auth service
    console.log('Logout clicked - not implemented')
  }

  const handleSettings = () => {
    // Placeholder - settings page doesn't exist yet
    console.log('Settings clicked - not implemented')
  }

  return (
    <div className="user-profile">
      <button
        className="user-profile-trigger"
        onClick={() => setShowMenu(!showMenu)}
      >
        <span className="user-avatar">{user.name.charAt(0)}</span>
        <span className="user-name">{user.name}</span>
      </button>
      {showMenu && (
        <div className="user-profile-menu">
          <div className="user-profile-info">
            <p className="user-profile-name">{user.name}</p>
            <p className="user-profile-email">{user.email}</p>
          </div>
          <div className="user-profile-actions">
            <button onClick={handleSettings} className="user-profile-action">
              Settings
            </button>
            <button onClick={handleLogout} className="user-profile-action">
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserProfile

