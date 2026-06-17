// ═══════════════════════════════════════════════════════
//  charts.js — All Chart.js components
//  Depends on: chart.umd.min.js (must load before this)
//
//  Canvas IDs used:
//    #ring1           → Stat card: Fees Collected ring
//    #ring2           → Stat card: Outstanding Dues ring
//    #ring3           → Stat card: Present Students ring
//    #attendanceBar   → Weekly Attendance bar chart
//    #performanceLine → Academic Performance line chart
//    #classDonut      → Class-wise Students donut
//    #examBar         → Exam Results by Subject bar chart
//    #deptPie         → Faculty by Department pie chart
//    #financeBar      → Monthly Finance bar chart
//    #transportDonut  → Transport Capacity donut
//    #hostelDonut     → Hostel Occupancy donut
// ═══════════════════════════════════════════════════════

// ─── Global Chart Defaults ───
Chart.defaults.color       = '#7480a0';
Chart.defaults.borderColor = '#262d42';
Chart.defaults.font.family = "'Inter', sans-serif";

// ─── Helper: Stat Ring Doughnut ───
// id    → canvas element id
// pct   → filled percentage (0–100)
// color → fill color hex
function ring(id, pct, color) {
  new Chart(document.getElementById(id), {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [pct, 100 - pct],
        backgroundColor: [color, 'rgba(255,255,255,.05)'],
        borderWidth: 0,
        hoverOffset: 0
      }]
    },
    options: {
      cutout: '72%',
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      animation: { duration: 1200 }
    }
  });
}

// Stat card rings
ring('ring1', 78, '#4f8ef7');   // Fees Collected  → 78%
ring('ring2', 34, '#f87171');   // Outstanding Dues → 34%
ring('ring3', 94, '#34d399');   // Present Students → 94%


// ---------------------- Weekly Attendance Bar Chart (#attendanceBar) -------------------------


new Chart(document.getElementById('attendanceBar'), {
  type: 'bar',
  data: {
    // Labels match your SQL day_of_week data insertions
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      { 
        label: 'Present', 
        data: [70, 60, 65, 78, 50, 40], // Real extracted present values
        backgroundColor: 'rgba(79,142,247,.7)', 
        borderRadius: 6 
      },
      { 
        label: 'Absent',  
        data: [10, 20, 15, 2, 30, 40],  // Real extracted absent values
        backgroundColor: 'rgba(248,113,113,.5)', 
        borderRadius: 6 
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: { 
      legend: { 
        position: 'bottom', 
        labels: { boxWidth: 10, padding: 16, font: { size: 11 } } 
      } 
    },
    scales: {
      x: { 
        grid: { display: false }, 
        ticks: { font: { size: 11 } } 
      },
      y: { 
        grid: { color: 'rgba(255,255,255,.04)' }, 
        ticks: { font: { size: 11 } },
        beginAtZero: true // Ensures clean visual baseline since max is 80
      }
    }
  }
});


// ---------------------- Academic Performance Line Chart (#performanceLine) -------------------------
new Chart(document.getElementById('performanceLine'), {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Class Average', data: [68, 72, 70, 75, 78, 74],
        borderColor: '#4f8ef7', backgroundColor: 'rgba(79,142,247,.12)',
        tension: .4, fill: true, pointBackgroundColor: '#4f8ef7', pointRadius: 4
      },
      {
        label: 'Pass Rate %', data: [82, 85, 80, 88, 90, 87],
        borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,.08)',
        tension: .4, fill: true, pointBackgroundColor: '#34d399', pointRadius: 4
      }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 16, font: { size: 11 } } } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,.04)' }, min: 50, max: 100 }
    }
  }
});

// ─── Class-wise Students Donut (#classDonut) ───
new Chart(document.getElementById('classDonut'), {
  type: 'doughnut',
  data: {
    labels: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    datasets: [{
      data: [210, 255, 280, 260, 243],
      backgroundColor: ['#4f8ef7', '#a78bfa', '#34d399', '#fb923c', '#f472b6'],
      borderWidth: 2, borderColor: '#181c27', hoverOffset: 6
    }]
  },
  options: {
    cutout: '60%',
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 10, font: { size: 10 } } } }
  }
});

// ─── Exam Results by Subject Bar Chart (#examBar) ───
new Chart(document.getElementById('examBar'), {
  type: 'bar',
  data: {
    labels: ['Math', 'Physics', 'English', 'Chemistry', 'Bio', 'History', 'CS'],
    datasets: [
      { label: 'Avg Score', data: [72, 68, 79, 65, 74, 81, 77], backgroundColor: 'rgba(167,139,250,.7)', borderRadius: 6 },
      { label: 'Pass %',    data: [85, 79, 91, 74, 88, 93, 87], backgroundColor: 'rgba(52,211,153,.5)',  borderRadius: 6 }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 16, font: { size: 11 } } } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,.04)' }, max: 100 }
    }
  }
});

// ─── Faculty by Department Pie Chart (#deptPie) ───
new Chart(document.getElementById('deptPie'), {
  type: 'pie',
  data: {
    labels: ['Sciences', 'Math', 'Humanities', 'Commerce', 'Arts', 'Admin', 'Physical Ed'],
    datasets: [{
      data: [18, 14, 12, 11, 8, 14, 10],
      backgroundColor: ['#4f8ef7', '#a78bfa', '#34d399', '#fb923c', '#f472b6', '#fbbf24', '#38bdf8'],
      borderWidth: 2, borderColor: '#181c27', hoverOffset: 6
    }]
  },
  options: {
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 10, font: { size: 9 } } } }
  }
});

// ─── Monthly Finance Bar Chart (#financeBar) ───
new Chart(document.getElementById('financeBar'), {
  type: 'bar',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Fee Collected (₨ 000)', data: [1200, 1380, 1250, 1450, 1600, 1400], backgroundColor: 'rgba(79,142,247,.7)',  borderRadius: 6 },
      { label: 'Staff Salary (₨ 000)',  data: [820,  820,  820,  840,  840,  840],  backgroundColor: 'rgba(248,113,113,.5)', borderRadius: 6 },
      { label: 'Expenses (₨ 000)',      data: [180,  210,  195,  220,  240,  200],  backgroundColor: 'rgba(251,191,36,.5)',  borderRadius: 6 }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, padding: 16, font: { size: 11 } } } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,.04)' } }
    }
  }
});

// ─── Transport Capacity Donut (#transportDonut) ───
new Chart(document.getElementById('transportDonut'), {
  type: 'doughnut',
  data: {
    datasets: [{
      data: [67, 33],
      backgroundColor: ['#4f8ef7', 'rgba(255,255,255,.06)'],
      borderWidth: 0
    }]
  },
  options: { cutout: '68%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }
});

// ─── Hostel Occupancy Donut (#hostelDonut) ───
new Chart(document.getElementById('hostelDonut'), {
  type: 'doughnut',
  data: {
    datasets: [{
      data: [83, 17],
      backgroundColor: ['#a78bfa', 'rgba(255,255,255,.06)'],
      borderWidth: 0
    }]
  },
  options: { cutout: '68%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }
});
