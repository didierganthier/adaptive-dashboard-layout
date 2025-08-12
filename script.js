// Initialize click counts from localStorage or set defaults
let clickCounts = JSON.parse(localStorage.getItem('clickCounts')) || {
  dashboard: 0,
  analytics: 0,
  reports: 0,
  settings: 0
};

// Get DOM elements
const menu = document.getElementById('menu');
const toggleBtn = document.getElementById('toggleBtn');
const sidebar = document.getElementById('sidebar');
const contentArea = document.getElementById('contentArea');

// Function to reorder menu based on click counts
function reorderMenu() {
  const menuItems = Array.from(menu.children);
  menuItems.sort((a, b) => {
    const idA = a.getAttribute('data-id');
    const idB = b.getAttribute('data-id');
    return clickCounts[idB] - clickCounts[idA];
  });
  menu.innerHTML = '';
  menuItems.forEach(item => menu.appendChild(item));
}

// Function to update content area
function updateContent(id) {
  contentArea.innerHTML = `<h2>${id.charAt(0).toUpperCase() + id.slice(1)}</h2><p>This is the ${id} section.</p>`;
}

// Track clicks on menu items
menu.addEventListener('click', (e) => {
  const menuItem = e.target.closest('li');
  if (menuItem) {
    const id = menuItem.getAttribute('data-id');
    clickCounts[id]++;
    localStorage.setItem('clickCounts', JSON.stringify(clickCounts));
    reorderMenu();
    updateContent(id);
    // Hide sidebar on mobile after click
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('active');
    }
  }
});

// Toggle sidebar on mobile
toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

// Initialize menu order
reorderMenu();

// Handle window resize for responsive layout
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('active');
  }
});

// Optional: Simulate content for each section
const contentMap = {
  dashboard: 'This is the dashboard section.',
  analytics: 'This is the analytics section.',
  reports: 'This is the reports section.',
  settings: 'This is the settings section.'
};