// attendance.js - Handled exclusively for attendance.html page load
document.addEventListener("DOMContentLoaded", () => {
    const tableContainer = document.getElementById('attendance-table-container');

    // 1. Set up immediate visual placeholder
    tableContainer.innerHTML = `
        <div class="text-center p-12 text-slate-400">
            <span class="animate-pulse block text-lg">Querying raw attendance records database...</span>
        </div>
    `;

    // 2. Fetch records from your running backend server
    fetch('https://school-management-system-backend-kappa.vercel.app/api/attendance')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Server returned a status of ${response.status} (Route Not Found)`);
            }
            return response.json();
        })
        .then(attendanceData => {
            let rowsHtml = '';

            attendanceData.forEach(record => {
                // Status ke mutabik pill color select karne ke liye condition
                const isPresent = record.status === 'Present';
                const statusClass = isPresent 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/20';

                rowsHtml += `
                    <tr class="border-b border-slate-800 hover:bg-slate-800/40 text-slate-300 transition-colors">
                        <td class="py-4 px-6 font-mono text-sm text-sky-400 border-r border-slate-800/60">${record.student_id}</td>
                        <td class="py-4 px-6 text-center border-r border-slate-800/60 text-slate-400">${record.class_subject_id}</td>
                        <td class="py-4 px-6 border-r border-slate-800/60">${record.attendance_date}</td>
                        <td class="py-4 px-6 text-center">
                            <span class="${statusClass} px-3 py-1 rounded-md text-xs font-medium inline-block min-w-[90px]">
                                ${record.status}
                            </span>
                        </td>
                    </tr>
                `;
            });

            tableContainer.innerHTML = `
                <div class="bg-[#161925] p-6 rounded-xl border border-slate-800/60 shadow-xl">

                    <div class="overflow-x-auto rounded-xl border border-slate-800">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="border-b-2 border-slate-700 text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-900/60">
                                    <th class="py-4 px-6 border-r border-slate-800/80">Student ID</th>
                                    <th class="py-4 px-6 text-center border-r border-slate-800/80">Subject ID</th>
                                    <th class="py-4 px-6 border-r border-slate-800/80">Attendance Date</th>
                                    <th class="py-4 px-6 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-800/60">
                                ${rowsHtml.length > 0 ? rowsHtml : '<tr><td colspan="4" class="text-center py-12 text-slate-500 font-medium">No raw attendance logs found.</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        })
        .catch(error => {
            console.error('API Fetch failed:', error);
            tableContainer.innerHTML = `
                <div class="bg-red-500/10 border border-red-500/20 p-6 rounded-lg text-red-400 max-w-2xl mx-auto mt-6">
                    <h3 class="font-bold text-md mb-1">Database API Connection Error</h3>
                    <p class="text-xs opacity-90 leading-relaxed">
                        ${error.message}
                    </p>
                </div>
            `;
        });
});