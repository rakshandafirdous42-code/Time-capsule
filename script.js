// Grab elements from HTML
const capsuleForm = document.getElementById('capsuleForm');
const capsuleList = document.getElementById('capsuleList');

// Load saved capsules from browser storage (or start with an empty list)
let capsules = JSON.parse(localStorage.getItem('vintageCapsules')) || [];

// Save capsules to browser storage
function saveCapsules() {
  localStorage.setItem('vintageCapsules', JSON.stringify(capsules));
}

// Format remaining time into Days, Hours, Minutes, Seconds
function getCountdownText(unlockTime) {
  const now = new Date().getTime();
  const distance = unlockTime - now;

  if (distance <= 0) {
    return null; // Ready to unlock!
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return `${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
}

// Display all capsules on the page
function renderCapsules() {
  capsuleList.innerHTML = '';

  if (capsules.length === 0) {
    capsuleList.innerHTML = '<p style="text-align:center; color:#6b5344; font-style:italic;">Your vault is empty. Write your first letter above!</p>';
    return;
  }

  capsules.forEach((capsule) => {
    const unlockTimestamp = new Date(capsule.unlockDate).getTime();
    const countdown = getCountdownText(unlockTimestamp);
    const isLocked = countdown !== null;

    const card = document.createElement('div');
    card.className = `capsule-card ${isLocked ? 'locked' : ''}`;

    const formattedUnlockDate = new Date(capsule.unlockDate).toLocaleString([], {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    card.innerHTML = `
      <div class="capsule-header">
        <span class="capsule-title">${capsule.title}</span>
        <span class="status-badge ${isLocked ? 'status-locked' : 'status-unlocked'}">
          ${isLocked ? 'Sealed' : 'Unlocked'}
        </span>
      </div>
      <p style="font-size: 0.85rem; color: #6b5344;">
        Written on ${capsule.createdAt} • Opens ${formattedUnlockDate}
      </p>
      ${
        isLocked
          ? `<div class="countdown-box">🔒 ${countdown}</div>`
          : `<div class="letter-content">${capsule.message}</div>`
      }
      <button class="delete-btn" onclick="deleteCapsule(${capsule.id})">Discard Capsule</button>
    `;

    capsuleList.appendChild(card);
  });
}

// Handle form submission when "Seal Capsule" is clicked
capsuleForm.addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent page from refreshing

  const titleInput = document.getElementById('title').value.trim();
  const messageInput = document.getElementById('message').value.trim();
  const unlockDateInput = document.getElementById('unlockDate').value;

  const newCapsule = {
    id: Date.now(),
    title: titleInput,
    message: messageInput,
    unlockDate: unlockDateInput,
    createdAt: new Date().toLocaleDateString([], { dateStyle: 'medium' })
  };

  capsules.unshift(newCapsule); // Add newest capsule to the top
  saveCapsules();
  renderCapsules();

  capsuleForm.reset(); // Clear the form fields
});

// Delete a capsule
function deleteCapsule(id) {
  capsules = capsules.filter((capsule) => capsule.id !== id);
  saveCapsules();
  renderCapsules();
}

// Update the countdown every 1 second
setInterval(renderCapsules, 1000);

// Initial load when page opens
renderCapsules();

// Festive Click Animation
const festiveIcons = ['✨', '🎁', '🎄', '🥂', '⭐', '❄️'];

document.addEventListener('click', function (e) {
  const sparkle = document.createElement('span');
  sparkle.className = 'click-sparkle';
  
  // Pick a random festive icon
  sparkle.textContent = festiveIcons[Math.floor(Math.random() * festiveIcons.length)];
  
  // Place it right at the mouse click coordinates (X and Y)
  sparkle.style.left = `${e.clientX}px`;
  sparkle.style.top = `${e.clientY}px`;
  
  document.body.appendChild(sparkle);

  // Clean it up after animation finishes so the page stays fast
  setTimeout(() => {
    sparkle.remove();
  }, 900);
});