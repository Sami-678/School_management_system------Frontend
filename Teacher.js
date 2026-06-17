// Teacher.js - Handled exclusively for teacher.html page load
document.addEventListener("DOMContentLoaded", () => {
    const tableContainer = document.getElementById('teacher-table-container');

    // 1. Set up immediate visual placeholder
    tableContainer.innerHTML = `
        <div class="text-center p-12 text-slate-400">
            <span class="animate-pulse block text-lg">Querying academic faculty database...</span>
        </div>
    `;

    // 2. Fetch records from your running backend server
    fetch('https://school-management-system-backend-kappa.vercel.app/api/teachers')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Server returned a status of ${response.status} (Route Not Found)`);
            }
            return response.json();
        })
        .then(teachers => {
            let rowsHtml = '';

            teachers.forEach(teacher => {
                // Department ke base par custom colors generate karne ke liye helper
                let deptBadgeColor = 'bg-slate-800 text-slate-400';
                if (teacher.department_id === 'D-CS') deptBadgeColor = 'bg-sky-500/10 text-sky-400 border border-sky-500/20';
                if (teacher.department_id === 'D-MA') deptBadgeColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
                if (teacher.department_id === 'D-SC') deptBadgeColor = 'bg-purple-500/10 text-purple-400 border border-purple-500/20';

                rowsHtml += `
                    <tr class="border-b border-slate-800 hover:bg-slate-800/40 text-slate-300 transition-colors">
                        <td class="py-4 px-6 font-mono text-sm text-sky-400 border-r border-slate-800/60">${teacher.teacher_id}</td>
                        <td class="py-4 px-6 font-semibold text-white border-r border-slate-800/60">${teacher.first_name} ${teacher.last_name}</td>
                        <td class="py-4 px-6 font-mono text-sm border-r border-slate-800/60 text-slate-400">${teacher.email}</td>
                        <td class="py-4 px-6 text-center">
                            <span class="${deptBadgeColor} px-2.5 py-1 rounded-md text-xs font-semibold inline-block min-w-[70px]">
                                ${teacher.department_id || 'None'}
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
                                    <th class="py-4 px-6 border-r border-slate-800/80">Teacher ID</th>
                                    <th class="py-4 px-6 border-r border-slate-800/80">Full Name</th>
                                    <th class="py-4 px-6 border-r border-slate-800/80">Email Address</th>
                                    <th class="py-4 px-6 text-center">Department</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-800/60">
                                ${rowsHtml.length > 0 ? rowsHtml : '<tr><td colspan="4" class="text-center py-12 text-slate-500 font-medium">No teacher records registered yet.</td></tr>'}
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