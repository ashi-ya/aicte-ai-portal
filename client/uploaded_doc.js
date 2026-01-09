document.addEventListener('DOMContentLoaded', async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    alert('Please login first.');
    window.location.href = 'login.html';
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/user/profile', {
      headers: {
        'Authorization': 'Bearer ' + token
      }
    });

    if (res.status === 401 || res.status === 403) {
      alert('Session expired, please login again.');
      window.location.href = 'login.html';
      return;
    }

    const data = await res.json();
    document.getElementById('user-name').textContent = data.name;
    document.getElementById('user-email').textContent = data.email;

  } catch (error) {
    console.error('Fetch error:', error);
    alert('Network error. Please try again.');
  }
});

function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}
