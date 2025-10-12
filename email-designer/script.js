/* Device width toggle */
const frame = document.getElementById('frame');
document.querySelectorAll('.device-control button[data-device]').forEach(btn => {
  btn.addEventListener('click', () => {
    const device = btn.getAttribute('data-device');
    
    // Update frame class
    frame.classList.remove('desktop', 'tablet', 'mobile');
    frame.classList.add(device);
    
    // Update button states
    document.querySelectorAll('.device-control button[data-device]').forEach(b => {
      b.setAttribute('aria-pressed', 'false');
    });
    btn.setAttribute('aria-pressed', 'true');
    
    console.log(`Preview switched to: ${device}`);
  });
});

/* Theme toggle (light/dark) */
document.getElementById('themeToggle').addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  
  const isDark = document.documentElement.classList.contains('dark');
  console.log(`Theme switched to: ${isDark ? 'dark' : 'light'}`);
});

/* Button interactions for demo */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const variant = btn.getAttribute('data-variant') || 'default';
    console.log(`Button clicked: ${variant} variant`);
    
    // Add a subtle feedback animation
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      btn.style.transform = '';
    }, 100);
  });
});

/* Social link interactions */
document.querySelectorAll('.social').forEach(social => {
  social.addEventListener('click', (e) => {
    e.preventDefault();
    const platform = social.getAttribute('aria-label') || 'Unknown';
    console.log(`Social link clicked: ${platform}`);
  });
});

/* Initialize on load */
document.addEventListener('DOMContentLoaded', () => {
  console.log('Creative Email Template initialized');
  
  // Set initial device if needed
  const initialDevice = 'desktop';
  frame.classList.add(initialDevice);
  
  // Any other initialization code can go here
});

