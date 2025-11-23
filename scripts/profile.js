document.addEventListener('DOMContentLoaded', () => {
  populateForm();
  const form = document.getElementById('profile-form');
  if (form) form.addEventListener('submit', saveProfile);
});

function populateForm() {
  const u = DataManager.getUser();
  document.getElementById('name').value = u.name || '';
  document.getElementById('handle').value = u.handle || '';
  document.getElementById('avatar').value = u.avatar || '';
  document.getElementById('bio').value = u.bio || '';
  document.getElementById('streak').value = u.streak || 0;
  document.getElementById('skills').value = (u.skills || []).join(', ');
  document.getElementById('goals').value = u.goals || '';
}

function saveProfile(e) {
  e.preventDefault();
  const updates = {
    name: (document.getElementById('name').value || 'Unnamed').trim(),
    handle: (document.getElementById('handle').value || '@me').trim(),
    avatar: (document.getElementById('avatar').value || '').trim().slice(0,2).toUpperCase() || 'U',
    bio: document.getElementById('bio').value.trim(),
    streak: parseInt(document.getElementById('streak').value, 10) || 0,
    skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(Boolean),
    goals: document.getElementById('goals').value.trim()
  };

  DataManager.updateUser(updates);
  // quick feedback
  alert('Profile saved');
  window.location.href = 'index.html';
}
