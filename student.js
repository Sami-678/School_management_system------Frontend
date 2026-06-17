// student.js - Handled exclusively for student.html page load
document.addEventListener("DOMContentLoaded", () => {
    const tableContainer = document.getElementById('student-table-container');

    // 1. Set up immediate visual placeholder
    tableContainer.innerHTML = `
        <div class="text-center p-12 text-slate-400">
            <span class="animate-pulse block text-lg">Querying academic records database...</span>
        </div>
    `;

    // 2. Fetch records from your running backend server
    fetch('https://school-management-system-backend-kappa.vercel.app/api/students')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Server returned a status of ${response.status} (Route Not Found)`);
            }
            return response.json();
        })
        .then(students => {
            let rowsHtml = '';

            students.forEach(student => {
                // FIXED: Changed student.dob to student.date_of_birth to match SQL schema
                rowsHtml += `
                    <tr class="border-b border-slate-800 hover:bg-slate-800/40 text-slate-300 transition-colors">
                        <td class="py-3.5 px-4 font-mono text-sm text-blue-400">${student.student_id}</td>
                        <td class="py-3.5 px-4 font-semibold text-white">${student.first_name} ${student.last_name}</td>
                        <td class="py-3.5 px-4">${student.class_id || '<span class="text-slate-500">Unassigned</span>'}</td>
                        <td class="py-3.5 px-4">${student.date_of_birth.split('T')[0]}</td>
                        <td class="py-3.5 px-4">
                            <span class="bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-md text-xs font-medium">
                                Enrolled
                            </span>
                        </td>
                    </tr>
                `;
            });

            tableContainer.innerHTML = `
                <div class="bg-[#161925] p-6 rounded-xl border border-slate-800/60 shadow-xl">
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="border-b border-slate-700 text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-900/30 ">
                                    <th class="py-3.5 px-4">Student ID</th>
                                    <th class="py-3.5 px-4">Full Name</th>
                                    <th class="py-3.5 px-4">Class Code</th>
                                    <th class="py-3.5 px-4">Date of Birth</th>
                                    <th class="py-3.5 px-4">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rowsHtml.length > 0 ? rowsHtml : '<tr><td colspan="5" class="text-center py-8 text-slate-500">No active student profiles found.</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
            
            // Optional: Update sidebar badge with loaded total (Should show 50 now)
            const badge = document.getElementById('sidebar-students-badge');
            if (badge) badge.innerText = students.length;
        })
        .catch(error => {
            console.error('API Fetch failed:', error);
            tableContainer.innerHTML = `
                <div class="bg-red-500/10 border border-red-500/20 p-6 rounded-lg text-red-400 max-w-2xl mx-auto mt-6">
                    <h3 class="font-bold text-md mb-1">Database API Connection Error</h3>
                    <p class="text-xs opacity-90 leading-relaxed">
                        ${error.message}<br><br>
                        <strong>Troubleshooting Steps:</strong><br>
                        1. Stop your terminal server and verify that your route path is exactly spelling out <code class="bg-slate-900 px-1 py-0.5 rounded text-yellow-400">app.get('/api/students', ...)</code> lowercase.<br>
                        2. Ensure your Express server script explicitly invokes <code class="bg-slate-900 px-1 py-0.5 rounded text-yellow-400">app.use(cors())</code> right below creation initialization.
                    </p>
                </div>
            `;
        });
});