// Exams.js - Handled exclusively for exams page layout loading
document.addEventListener("DOMContentLoaded", () => {
    const tableContainer = document.getElementById('exams-table-container');

    // 1. Set up immediate visual placeholder
    if (tableContainer) {
        tableContainer.innerHTML = `
            <div class="text-center p-12 text-slate-400">
                <span class="animate-pulse block text-lg">Querying comprehensive examination registry...</span>
            </div>
        `;
    }

    // 2. Fetch records from your running backend server
    fetch('https://school-management-system-backend-kappa.vercel.app/api/exams')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Server returned a status of ${response.status} (Route Not Found)`);
            }
            return response.json();
        })
        .then(examsData => {
            let rowsHtml = '';

            examsData.forEach(exam => {
                // Exam category ke base par custom badges color codes (Midterm vs Final)
                const isMidterm = exam.exam_name.toLowerCase().includes('midterm');
                const badgeStyle = isMidterm 
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';

                rowsHtml += `
                    <tr class="border-b border-slate-800 hover:bg-slate-800/40 text-slate-300 transition-colors">
                        <td class="py-4 px-6 font-mono text-sm text-sky-400 border-r border-slate-800/60">${exam.exam_pk}</td>
                        <td class="py-4 px-6 border-r border-slate-800/60 font-medium text-white max-w-xs truncate" title="${exam.exam_name}">
                            ${exam.exam_name}
                        </td>
                        <td class="py-4 px-6 text-center border-r border-slate-800/60 text-slate-400 font-mono text-sm">${exam.class_subject_id}</td>
                        <td class="py-4 px-6 border-r border-slate-800/60 font-mono text-sm">${exam.exam_date}</td>
                        <td class="py-4 px-6 text-center">
                            <span class="${badgeStyle} px-3 py-1 rounded-md text-xs font-semibold inline-block min-w-[75px]">
                                ${exam.max_marks} Pts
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
                                    <th class="py-4 px-6 border-r border-slate-800/80 w-20">ID</th>
                                    <th class="py-4 px-6 border-r border-slate-800/80">Assessment Title</th>
                                    <th class="py-4 px-6 text-center border-r border-slate-800/80 w-32">Subject ID</th>
                                    <th class="py-4 px-6 border-r border-slate-800/80 w-40">Scheduled Date</th>
                                    <th class="py-4 px-6 text-center w-36">Max Marks</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-800/60">
                                ${rowsHtml.length > 0 ? rowsHtml : '<tr><td colspan="5" class="text-center py-12 text-slate-500 font-medium">No schedules generated yet.</td></tr>'}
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