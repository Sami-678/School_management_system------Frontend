// ═══════════════════════════════════════════
//  data.js — Fee table data & DOM rendering
//  Targets: #feeTableBody
// ═══════════════════════════════════════════
// ═══════════════════════════════════════════
//  data.js — Updated Dynamic Fee Engine
// ═══════════════════════════════════════════

function statusBadge(statusValue) {
  // Supports 'Partially Paid' status styles alongside standard configurations
  const badgeClasses = { 
    'Paid': 'badge-green', 
    'Partially Paid': 'badge-blue', 
    'Pending': 'badge-orange', 
    'Overdue': 'badge-red',
    'Unpaid': 'badge-red'
  };
  return `<span class="badge ${badgeClasses[statusValue] || 'badge-blue'}">${statusValue}</span>`;
}

// Formats numbers into currency format (e.g., 1200 -> Rs 1,200)
function formatCurrency(value) {
  const numericVal = parseFloat(value);
  return `Rs ${numericVal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

async function loadLiveTransactions() {
  const tbody = document.getElementById('feeTableBody');
  
  try {
    // 1. Fetch live metrics from your server layout endpoint
    const response = await fetch('https://school-management-system-backend-kappa.vercel.app/api/stats/recent-transactions');
    const records = await response.json();
    
    // 2. Clear old static mock rows safely
    tbody.innerHTML = '';
    
    // 3. Loop over your database view outputs
    records.forEach(row => {
      // ✅ FIX: Extract the actual human name string from your view response payload
      const studentName = row.student_name; 

      tbody.innerHTML += `
        <tr>
          <td>
            <div class="student-cell">
              ${studentName} </div>
          </td>
          <td style="color:var(--muted)">${row.roll_no}</td> <td>${row.fee_type}</td>
          <td style="font-weight:600">${formatCurrency(row.amount)}</td>
          <td>${statusBadge(row.status)}</td>
        </tr>
      `;
    });
  } catch (error) {
    console.error('Front-end table draw exception:', error);
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Failed to pull real-time fee details.</td></tr>`;
  }
}

// Run the script as soon as the DOM finishes building
document.addEventListener('DOMContentLoaded', loadLiveTransactions);




