// --- CARD 3D ROTATIONAL TILT EFFECT ---
function applyCardTiltEffect() {
  const tiltCards = document.querySelectorAll('.project-card, .about-image-card, .ai-chat-panel, .ai-analyzer-panel');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((centerY - y) / centerY) * 5;
      const rotateY = ((x - centerX) / centerX) * 5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0deg)';
    });
  });
}

// --- MAGNETIC BUTTON OFFSET HOOKS ---
function initMagneticButtons() {
  const magnetButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .sound-toggle-btn');
  
  magnetButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

// Start listeners
window.addEventListener('DOMContentLoaded', () => {
  applyCardTiltEffect();
  initMagneticButtons();
});

// Expose refresh hovers for dynamic elements
window.refreshCursorHovers = function() {};