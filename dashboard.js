const dashboardScreen = `
<main class="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark">
    <!-- Fixed Header -->
    <header class="h-20 flex md:items-center justify-between px-4 md:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 sticky top-0 z-20">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <div>
                <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Dashboard Overview</h2>
                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Business Performance Tracking</p>
            </div>
        </div>
        <div class="flex items-center gap-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:block">Filter:</span>
            <div class="flex items-center gap-2">
                <select class="bg-slate-50 border-none rounded-lg text-xs px-3 py-1.5 focus:ring-1 focus:ring-primary font-bold text-primary" onchange="toggleCustomDate(this)">
                    <option>Today</option>
                    <option selected>Last 30 Days</option>
                    <option>Last 6 Months</option>
                    <option>This Year</option>
                    <option>Custom Range</option>
                    <option>All Time</option>
                </select>
                <div class="hidden items-center gap-2 custom-date-inputs">
                    <input type="date" class="bg-slate-50 border-none rounded-lg text-xs px-3 py-1.5 focus:ring-1 focus:ring-primary font-bold text-primary">
                    <span class="text-slate-400 font-bold">-</span>
                    <input type="date" class="bg-slate-50 border-none rounded-lg text-xs px-3 py-1.5 focus:ring-1 focus:ring-primary font-bold text-primary">
                </div>
            </div>
        </div>
    </header>

    <!-- Scrollable Content -->
    <div class="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-8">
        <!-- Metric Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <!-- Revenue Card -->
            <div class="bg-[#2497d3] p-6 rounded-xl border border-[#2497d3] shadow-md text-white">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-3 bg-white/20 rounded-lg text-white">
                        <span class="material-symbols-outlined">payments</span>
                    </div>
                    <span class="text-xs font-bold text-white bg-white/20 px-2 py-1 rounded-full uppercase tracking-wider">+12.5%</span>
                </div>
                <p class="text-sm text-white/80 font-medium">Total Revenue</p>
                <h3 class="text-2xl font-bold mt-1">₹45,280.00</h3>
                <p class="text-xs text-white/60 mt-2">vs last 30 days</p>
            </div>
            <!-- Pending Quotations Card -->
            <div class="bg-[#fbcc36] p-6 rounded-xl border border-[#fbcc36] shadow-md text-slate-900">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-3 bg-white/40 rounded-lg text-slate-900">
                        <span class="material-symbols-outlined">hourglass_empty</span>
                    </div>
                    <span class="text-xs font-bold text-slate-900 bg-white/40 px-2 py-1 rounded-full uppercase tracking-wider">Active</span>
                </div>
                <p class="text-sm text-slate-900/80 font-medium">Pending Quotations</p>
                <h3 class="text-2xl font-bold mt-1">12</h3>
                <p class="text-xs text-slate-900/60 mt-2">Awaiting client approval</p>
            </div>
            <!-- Overdue Invoices Card -->
            <div class="bg-brand-red p-6 rounded-xl border border-brand-red shadow-md text-white">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-3 bg-white/20 rounded-lg text-white">
                        <span class="material-symbols-outlined">priority_high</span>
                    </div>
                    <span class="text-xs font-bold text-white bg-white/20 px-2 py-1 rounded-full uppercase tracking-wider">Urgent</span>
                </div>
                <p class="text-sm text-white/80 font-medium">Overdue Invoices</p>
                <h3 class="text-2xl font-bold mt-1">5</h3>
                <p class="text-xs text-white/60 mt-2">Requires immediate follow-up</p>
            </div>
        </div>

        <!-- Middle Section: Trends & Reports -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
            <!-- Chart Card -->
            <div class="lg:col-span-2 bg-white dark:bg-slate-900/50 p-6 rounded-xl border-2 border-[#3856a3]/10 shadow-md">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="font-black text-lg text-[#3856a3] uppercase tracking-tighter">Invoices & Quotations Trend</h3>
                    <select class="text-xs font-bold border-slate-200 rounded-lg bg-slate-50 px-2 py-1">
                        <option>Last 6 Months</option>
                        <option>Last 12 Months</option>
                    </select>
                </div>
                <div class="relative h-[300px] w-full">
                    <canvas id="trendChart"></canvas>
                </div>
            </div>
            
            <!-- Pie Chart Card -->
            <div class="bg-white dark:bg-slate-900/50 p-6 rounded-xl border-2 border-[#3856a3]/10 shadow-md flex flex-col">
                <h3 class="font-black text-lg text-[#3856a3] mb-6 uppercase tracking-tighter text-center">Invoices Status</h3>
                <div class="relative flex-1 min-h-[250px] w-full flex items-center justify-center">
                    <canvas id="statusChart"></canvas>
                </div>
                <div class="mt-4 grid grid-cols-2 gap-2">
                    <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                        <span class="size-2 rounded-full bg-[#2497d3]"></span> Paid
                    </div>
                    <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                        <span class="size-2 rounded-full bg-[#fbcc36]"></span> Pending
                    </div>
                    <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                        <span class="size-2 rounded-full bg-[#dd343a]"></span> Overdue
                    </div>
                    <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                        <span class="size-2 rounded-full bg-[#3856a3]"></span> Draft
                    </div>
                </div>
            </div>
        </div>

        <!-- Recent Invoices Table -->
        <div class="bg-white dark:bg-slate-900 rounded-xl border-2 border-[#3856a3]/10 shadow-xl overflow-hidden">
            <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 class="font-bold text-lg">Recent Invoices</h3>
                <button class="text-sm font-bold text-primary hover:underline" onclick="navigateTo('invoices')">View All Invoices</button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead class="bg-slate-50/80 text-slate-500 uppercase text-[10px] font-black tracking-widest">
                        <tr>
                            <th class="px-6 py-4">Invoice ID</th>
                            <th class="px-6 py-4">Client</th>
                            <th class="px-6 py-4">Amount</th>
                            <th class="px-6 py-4">Status</th>
                            <th class="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 font-bold text-slate-900">#INV-2024-001</td>
                            <td class="px-6 py-4 text-sm text-slate-600">Acme Corp</td>
                            <td class="px-6 py-4 text-sm font-bold">₹2,400.00</td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 text-[10px] font-bold uppercase rounded bg-green-100 text-green-700">Paid</span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button class="text-slate-400 hover:text-primary"><span class="material-symbols-outlined">more_vert</span></button>
                            </td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 font-bold text-slate-900">#INV-2024-002</td>
                            <td class="px-6 py-4 text-sm text-slate-600">Stark Industries</td>
                            <td class="px-6 py-4 text-sm font-bold">₹4,850.00</td>
                            <td class="px-6 py-4">
                                <span class="px-2 py-1 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-700">Pending</span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button class="text-slate-400 hover:text-primary"><span class="material-symbols-outlined">more_vert</span></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</main>
`;

function initTrendChart() {
    // 1. Line Chart
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
        const existingTrend = Chart.getChart(trendCtx);
        if (existingTrend) existingTrend.destroy();

        new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Quotations',
                        data: [12, 19, 15, 25, 22, 30],
                        borderColor: '#2497d3',
                        backgroundColor: '#2497d320',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Invoices',
                        data: [8, 12, 10, 20, 18, 25],
                        borderColor: '#dd343a',
                        backgroundColor: '#dd343a20',
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { usePointStyle: true, font: { weight: 'bold' } }
                    }
                },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // 2. Pie Chart
    const statusCtx = document.getElementById('statusChart');
    if (statusCtx) {
        const existingStatus = Chart.getChart(statusCtx);
        if (existingStatus) existingStatus.destroy();

        new Chart(statusCtx, {
            type: 'pie',
            data: {
                labels: ['Paid', 'Pending', 'Overdue', 'Draft'],
                datasets: [{
                    data: [45, 25, 15, 15],
                    backgroundColor: ['#2497d3', '#fbcc36', '#dd343a', '#3856a3'],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // We use custom legends below
                    }
                }
            }
        });
    }
}
