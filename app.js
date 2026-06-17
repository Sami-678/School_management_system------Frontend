// ----------------------------------------------
//  app.js — UI interactions & theme toggle
//
//  Controls:
//    #btnDark        → Moon button  (dark mode)
//    #btnLight       → Sun button   (light mode)
//    #sidebarToggle  → Collapse/expand left sidebar
//    #hamburger      → Mobile sidebar open/close
//    #sidebarOverlay → Click-outside to close sidebar
//    .sidebar        → Left navigation panel
// ----------------------------------------------



// ─── Theme Toggle ───
function setTheme(mode) {
  if (mode === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('btnLight').classList.add('active-light');
    document.getElementById('btnLight').classList.remove('active-dark');
    document.getElementById('btnDark').classList.remove('active-dark');
  } else {
    document.body.classList.remove('light-mode');
    document.getElementById('btnDark').classList.add('active-dark');
    document.getElementById('btnDark').classList.remove('active-light');
    document.getElementById('btnLight').classList.remove('active-light');
  }
}
setTheme('dark');

// ─── Sidebar Collapse / Expand (desktop) ───
// Clicking the hamburger menu icon in the logo area collapses
// the sidebar to icon-only mode (64px wide).
// Clicking again expands it back to full width.
let sidebarCollapsed = false;

function collapseSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const mainArea = document.getElementById('mainArea');

  sidebarCollapsed = !sidebarCollapsed;

  if (sidebarCollapsed) {
    sidebar.classList.add('collapsed');
    mainArea.style.marginLeft = '64px';
  } else {
    sidebar.classList.remove('collapsed');
    mainArea.style.marginLeft = '';   // revert to CSS variable
  }
}

// ─── Mobile Sidebar Toggle ───
// Opens/closes .sidebar on small screens with overlay backdrop.
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('visible');
}

// --------contains fetch api for total fees --------------------

// app.js

// 1. Wait until the HTML page is fully loaded in the browser
document.addEventListener("DOMContentLoaded", () => {
    fetchTotalFees();
    fetchOutstandingDues();
    fetchPresentToday();    
    // 1 TO 4 
    fetchTotalStudents();   
    fetchTotalDepartments();
    fetchTotalTeachers();
    fetchTotalClasses();
    renderAttendanceChart();

});

// ----------------------fuunction for changing the navbar logo ----------------------------

function updateNavbarTitle(pageName) {
  const title = document.getElementById('page-title');
  const breadcrumb = document.getElementById('page-breadcrumb');

  if (!title || !breadcrumb) return;

  // Dictionary mapping page keys to clean UI display strings
  const routes = {
    dashboard:  { h1: 'Dashboard',   sub: 'Overview · Academic Year 2025–26' },
    students:   { h1: 'Students',    sub: 'Management · Live Roster' },
    attendance: { h1: 'Attendance',  sub: 'Daily Logs · Campus Presence' },
    faculty:    { h1: 'Faculty',     sub: 'Administration · Human Resources' },
    exams:      { h1: 'Exams & Marks', sub: 'Academic Performance · Grading' },
    finance:    { h1: 'Finance',     sub: 'Accounts · Fee Collections' }
  };

  const selectedRoute = routes[pageName.toLowerCase()];

  if (selectedRoute) {
    title.innerText = selectedRoute.h1;
    breadcrumb.innerText = selectedRoute.sub;
  }
}

// -----------------Function for fetching total fees--------------------------

function fetchTotalFees() {
    const targetUrl = "https://school-management-system-backend-kappa.vercel.app/api/stats/total-fees";

    fetch(targetUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Could not fetch data from server");
            }
            return response.json(); 
        })
        .then((data) => {
            // FIX: Changed from data.totalFees to data.totalAmount to match backend key!
            const rawAmount = data.totalAmount || 0;

            const formattedAmount = formatCurrency(rawAmount);

            const textContainer = document.getElementById("total-fees-value");
            if (textContainer) {
                textContainer.innerText = formattedAmount;
            }
        })
        .catch((error) => {
            console.error("Error connecting to backend:", error);
            const textContainer = document.getElementById("total-fees-value");
            // FIX: Changed condition from (!textContainer) to (textContainer) so it actually targets the UI element
            if (textContainer) {
                textContainer.innerText = "Rs --";
            }
        });
}

// -----------------Function for fetching outstanding dues--------------------------
function fetchOutstandingDues() {
    const targetUrl = "https://school-management-system-backend-kappa.vercel.app/api/stats/remaining-dues";

    fetch(targetUrl)
        .then((response) => {
            if (!response.ok) throw new Error("Could not fetch outstanding dues");
            return response.json();
        })
        .then((data) => {
            // FIX: data.outstandingDues ko data.totalAmount kar diya takay backend key se match ho jaye!
            const rawAmount = data.totalAmount || 0;

            // Reuse the exact same formatter from formatters.js!
            const formattedAmount = formatCurrency(rawAmount);

            // Find your second card's ID and update its text content
            const textContainer = document.getElementById("outstanding-dues-value");
            if (textContainer) {
                textContainer.innerText = formattedAmount;
            }
        })
        .catch((error) => {
            console.error("Error connecting to backend:", error);
            const textContainer = document.getElementById("outstanding-dues-value");
            if (textContainer) {
                textContainer.innerText = "Rs --";
            }
        });
}

// ----------------------for total students present --------------------------
function fetchPresentToday() {
    const targetUrl = "https://school-management-system-backend-kappa.vercel.app/api/stats/present-today";

    fetch(targetUrl)
        .then((response) => {
            if (!response.ok) throw new Error("Could not fetch attendance data");
            return response.json();
        })
        .then((data) => {
            // Update Block 2: Present Students Today Card
            const presentCard = document.getElementById("present-students-value");
            if (presentCard) {
                // FIX: data.presentToday ko data.totalStudents kar diya backend key se match karne ke liye!
                const countValue = data.totalStudents || 0;
                presentCard.innerText = countValue.toLocaleString();
            }
        })
        .catch((error) => {
            console.error("Error fetching present today stats:", error);
            const presentCard = document.getElementById("present-students-value");
            if (presentCard) {
                presentCard.innerText = "--";
            }
        });
}

// ------------------for total students count ----------------
function fetchTotalStudents() {
    const targetUrl = "https://school-management-system-backend-kappa.vercel.app/api/stats/total-students";

    fetch(targetUrl)
        .then((response) => {
            if (!response.ok) throw new Error("Could not fetch total student count");
            return response.json();
        })
        .then((data) => {
            // FIX: data.totalRegisteredStudents ko data.totalStudents kar diya backend key se match karne ke liye!
            const countValue = data.totalStudents || 0;

            // Update Block 1: Sidebar Badge
            const sidebarBadge = document.getElementById("sidebar-students-badge");
            if (sidebarBadge) {
                sidebarBadge.innerText = countValue; 
            }

            // Update Block 3: Quick Stats Card
            const quickStatsCard = document.getElementById("qs-total-students-value");
            if (quickStatsCard) {
                quickStatsCard.innerText = countValue.toLocaleString();
            }
        })
        .catch((error) => {
            console.error("Error fetching total students:", error);
            const sidebarBadge = document.getElementById("sidebar-students-badge");
            const quickStatsCard = document.getElementById("qs-total-students-value");
            
            if (sidebarBadge) sidebarBadge.innerText = "!";
            if (quickStatsCard) quickStatsCard.innerText = "--";
        });
}

// ------------------for total students count ----------------

// -------------2-TOTAL DEPARTMENTS -------------------------

function fetchTotalDepartments() {
    fetch("https://school-management-system-backend-kappa.vercel.app/api/stats/total-departments")
        .then(res => { if (!res.ok) throw new Error(); return res.json(); })
        .then(data => {
            const container = document.getElementById("qs-departments-value");
            if (container) container.innerText = data.totalDepartments.toLocaleString();
        })
        .catch(err => console.error("Error fetching departments:", err));
}

// -------------3-TOTAL TEACHERS -------------------------
function fetchTotalTeachers() {
    fetch("https://school-management-system-backend-kappa.vercel.app/api/stats/total-teachers")
        .then(res => { if (!res.ok) throw new Error(); return res.json(); })
        .then(data => {
            const container = document.getElementById("qs-teachers-value");
            if (container) container.innerText = data.totalTeachers.toLocaleString();
        })
        .catch(err => console.error("Error fetching teachers:", err));
}

// -------------4-TOTAL CLASSES -------------------------
function fetchTotalClasses() {
    fetch("https://school-management-system-backend-kappa.vercel.app/api/stats/total-classes")
        .then(res => { if (!res.ok) throw new Error(); return res.json(); })
        .then(data => {
            const container = document.getElementById("qs-classes-value");
            if (container) container.innerText = data.totalClasses.toLocaleString();
        })
        .catch(err => console.error("Error fetching classes:", err));
}


// -----------------------FUNCTION TO RENDER ATTENDANCE CHART-------------------------

// Wrap your chart initialization in a function
async function renderAttendanceChart() {
  try {
    // 1. Fetch data from your backend API
    const response = await fetch('https://school-management-system-backend-kappa.vercel.app/api/attendance-stats');
    const apiData = await response.json();

    // 2. Initialize Chart.js using the API response arrays
    new Chart(document.getElementById('attendanceBar'), {
      type: 'bar',
      data: {
        labels: apiData.labels, // ['Mon', 'Tue', ...]
        datasets: [
          { 
            label: 'Present', 
            data: apiData.present, // [70, 60, ...]
            backgroundColor: 'rgba(79,142,247,.7)', 
            borderRadius: 6 
          },
          { 
            label: 'Absent',  
            data: apiData.absent, // [10, 20, ...]
            backgroundColor: 'rgba(248,113,113,.5)', 
            borderRadius: 6 
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { 
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: 16 } } 
        },
        scales: {
          x: { grid: { display: false } },
          y: { 
            grid: { color: 'rgba(255,255,255,.04)' },
            beginAtZero: true 
          }
        }
      }
    });

  } catch (error) {
    console.error("Failed to load chart data from API:", error);
  }
}


// ----------------NEXT PAGE --------------------------------

// -------------------SHOW STUDENT LIST------------------------
