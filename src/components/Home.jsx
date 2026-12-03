import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function HomePage() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (!userId) {
      navigate('/');
      return;
    }

    axios.get(`http://localhost:8083/api/profile/${userId}`)
      .then((res) => setProfile(res.data))
      .catch(() => setError('Could not fetch profile data.'));
  }, [userId, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    navigate('/');
  };

  return (
    <div >
      <div>
        <h2>Home Page</h2>
        <button onClick={handleLogout} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
      <hr />
      {error && <p>{error}</p>}
      {profile ? (
        <div >
          {profile.profileImage && (
            <img src={profile.profileImage} alt="Profile"  />
          )}
          <h3>{profile.fullName}</h3>
          <p><strong>Phone:</strong> {profile.phoneNumber}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>
        </div>
      ) : (
        !error && <p>Loading profile...</p>
      )}
    </div>
  );
}