// API Base URL - Change to your backend URL in production
const API_BASE = 'http://localhost:5000/api';

// Global variables
let currentUser = null;
let token = null;

// DOM elements
const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Tab switching
function showTab(tabName) {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
  
  if (tabName === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  }
}

// API helper with auth
async function apiRequest(endpoint, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Request failed');
  }
  return response.json();
}

// Form handlers
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  try {
    document.getElementById('login-error').textContent = '';
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    token = data.token;
    currentUser = data.student;
    showDashboard();
  } catch (error) {
    document.getElementById('login-error').textContent = error.message;
  }
});

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('reg-username').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  
  try {
    document.getElementById('reg-error').textContent = '';
    await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    });
    alert('Registration successful! Please login.');
    showTab('login');
  } catch (error) {
    document.getElementById('reg-error').textContent = error.message;
  }
});

// Dashboard functions
function showDashboard() {
  authSection.style.display = 'none';
  dashboardSection.style.display = 'block';
  document.getElementById('username-display').textContent = `Welcome, ${currentUser.username}!`;
  loadCourses();
  loadEnrollments();
}

async function loadCourses() {
  const coursesList = document.getElementById('courses-list');
  coursesList.innerHTML = '<div class="loading">Loading courses...</div>';
  
  try {
    const courses = await apiRequest('/courses');
    coursesList.innerHTML = courses.map(course => `
      <div class="course-card">
        <h3>${course.code} - ${course.name}</h3>
        <div class="course-info">${course.description || 'No description'}</div>
        <div class="course-info"><strong>${course.credits} credits</strong></div>
        <button class="enroll-btn" onclick="enrollCourse('${course._id}')">
          Enroll
        </button>
      </div>
    `).join('');
  } catch (error) {
    coursesList.innerHTML = '<p>Error loading courses</p>';
  }
}

async function loadEnrollments() {
  const enrollmentsList = document.getElementById('enrollments-list');
  enrollmentsList.innerHTML = '<div class="loading">Loading enrollments...</div>';
  
  try {
    const enrollments = await apiRequest('/enrollments/my');
    enrollmentsList.innerHTML = enrollments.map(enrollment => `
      <div class="enrollment-card">
        <h4>${enrollment.course.code} - ${enrollment.course.name}</h4>
        <div>Grade: ${enrollment.grade || 'Not assigned'}</div>
        <div>Enrolled: ${new Date(enrollment.createdAt).toLocaleDateString()}</div>
      </div>
    `).join('') || '<p>No enrollments yet.</p>';
  } catch (error) {
    enrollmentsList.innerHTML = '<p>Error loading enrollments</p>';
  }
}

async function enrollCourse(courseId) {
  try {
    await apiRequest('/enrollments', {
      method: 'POST',
      body: JSON.stringify({ courseId })
    });
    alert('Successfully enrolled!');
    loadCourses();
    loadEnrollments();
  } catch (error) {
    alert('Enrollment failed: ' + error.message);
  }
}

function logout() {
  currentUser = null;
  token = null;
  authSection.style.display = 'block';
  dashboardSection.style.display = 'none';
  document.getElementById('login-form').reset();
  document.getElementById('register-form').reset();
}

// Add sample data button for testing
function addSampleCourses() {
  // This would call POST /api/courses - uncomment for admin use
  console.log('Add sample courses via API if needed');
}

// Initialize - add some sample courses for demo (manual API call or backend seed)
console.log('Student Course Registration Frontend Ready!');
