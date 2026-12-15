import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { LogoMark } from '@/components/common/Logo';

const STATUS_LABEL: Record<string, string> = {
  pending_review: 'Pending review',
  approved: 'Approved',
  changes_required: 'Changes needed',
  rejected: 'Rejected',
  suspended: 'Suspended',
};

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const landlordStatus = user?.landlordProfile?.accountStatus;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">
        <LogoMark />
        <span className="navbar__brand-text">
          <span className="navbar__brand-name">Campus RoomLynk</span>
          <span className="navbar__brand-slogan">Student rooms you can trust</span>
        </span>
      </Link>

      {user && (
        <div className="navbar__links">
          {/* Each role sees only its own links. */}
          {user.role === 'student' && (
            <>
              <Link to="/browse">Browse</Link>
              <Link to="/my-bookings">My Bookings</Link>
            </>
          )}
          {user.role === 'landlord' && <Link to="/landlord">My Hostel</Link>}
          {user.role === 'admin' && <Link to="/admin">Landlord Reviews</Link>}

          {/* The landlord's approval status is visible everywhere, because it decides what they can do. */}
          {landlordStatus && (
            <span className={`status-chip status-chip--${landlordStatus}`}>{STATUS_LABEL[landlordStatus]}</span>
          )}

          <button onClick={handleLogout} className="navbar__logout">Log out</button>
        </div>
      )}
    </nav>
  );
}