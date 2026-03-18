const reportsScreen = `
<main class="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0 sticky top-0 z-20">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Reports & Analytics</h2>
        </div>
        <div class="flex items-center gap-4">
             <button class="bg-white border-2 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-slate-50 transition-all">
                <span class="material-symbols-outlined text-xl">download</span> Export PDF
            </button>
            <div class="flex items-center gap-2">
                <select class="bg-slate-50 border-none rounded-lg text-xs px-3 py-1.5 focus:ring-1 focus:ring-primary font-bold text-primary">
                    <option>Year 2024</option>
                    <option>Year 2023</option>
                </select>
            </div>
        </div>
    </header>

    <div class="flex-1 overflow-y-auto p-8 space-y-8">
        <!-- Quick Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-100 dark:border-slate-800 shadow-sm">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Total Revenue</p>
                <h3 class="text-2xl font-black text-slate-900 dark:text-white">₹14,28,430</h3>
                <p class="text-[10px] text-green-500 font-bold mt-2 flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs">trending_up</span> +12% from last month
                </p>
            </div>
            <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-100 dark:border-slate-800 shadow-sm">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Net Profit</p>
                <h3 class="text-2xl font-black text-slate-900 dark:text-white">₹8,42,120</h3>
                <p class="text-[10px] text-green-500 font-bold mt-2 flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs">trending_up</span> +8% from last month
                </p>
            </div>
            <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-100 dark:border-slate-800 shadow-sm">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Tax Collected</p>
                <h3 class="text-2xl font-black text-slate-900 dark:text-white">₹1,71,411</h3>
                <p class="text-[10px] text-slate-400 font-bold mt-2 opacity-60">Calculated at 12% Avg</p>
            </div>
            <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-100 dark:border-slate-800 shadow-sm">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Outstanding</p>
                <h3 class="text-2xl font-black text-red-500">₹2,24,500</h3>
                <p class="text-[10px] text-red-400 font-bold mt-2 flex items-center gap-1">
                    <span class="material-symbols-outlined text-xs">priority_high</span> 15 Pending Invoices
                </p>
            </div>
        </div>

        <!-- Charts Layout Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Large Section: Revenue Trends -->
            <div class="bg-white dark:bg-slate-900 p-8 rounded-2xl border-2 border-slate-100 dark:border-slate-800 shadow-xl">
                <div class="flex items-center justify-between mb-8">
                    <div>
                        <h3 class="text-lg font-black text-[#3856a3] uppercase tracking-tighter">Financial Growth</h3>
                        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Monthly Progress Tracker</p>
                    </div>
                    <div class="flex gap-2">
                        <span class="flex items-center gap-1 text-[10px] font-bold text-slate-500"><span class="size-2 rounded-full bg-[#2497d3]"></span> Revenue</span>
                        <span class="flex items-center gap-1 text-[10px] font-bold text-slate-500"><span class="size-2 rounded-full bg-[#3856a3]"></span> Profit</span>
                    </div>
                </div>
                <div class="h-[350px] w-full relative">
                    <canvas id="revenueAnalyticsChart"></canvas>
                </div>
            </div>

            <!-- Right Column: Distribution & Top Stats -->
            <div class="space-y-8">
                <!-- Sales by Category -->
                <div class="bg-white dark:bg-slate-900 p-8 rounded-2xl border-2 border-slate-100 dark:border-slate-800 shadow-xl">
                    <h3 class="text-lg font-black text-[#3856a3] uppercase tracking-tighter mb-8">Revenue Distribution</h3>
                    <div class="h-[250px] w-full relative">
                        <canvas id="distributionChart"></canvas>
                    </div>
                </div>

                <!-- Client Performance -->
                <div class="bg-white dark:bg-slate-900 p-8 rounded-2xl border-2 border-slate-100 dark:border-slate-800 shadow-xl">
                    <h3 class="text-lg font-black text-[#3856a3] uppercase tracking-tighter mb-6">Top Clients performance</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Acme Corporation</span>
                            <span class="text-xs font-black text-green-600">₹4,20,000</span>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Stark Industries</span>
                            <span class="text-xs font-black text-green-600">₹3,85,000</span>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Wayne Enterprises</span>
                            <span class="text-xs font-black text-green-600">₹2,10,000</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
`;

function initReportsCharts() {
    // 1. Financial Growth (Area Chart)
    const revCtx = document.getElementById('revenueAnalyticsChart');
    if (revCtx) {
        const existing = Chart.getChart(revCtx);
        if (existing) existing.destroy();

        new Chart(revCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Revenue',
                        data: [65000, 59000, 80000, 81000, 56000, 55000, 95000, 110000, 98000, 120000, 145000, 160000],
                        borderColor: '#2497d3',
                        backgroundColor: (context) => {
                            const chart = context.chart;
                            const {ctx, chartArea} = chart;
                            if (!chartArea) return null;
                            const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
                            gradient.addColorStop(0, '#2497d300');
                            gradient.addColorStop(1, '#2497d320');
                            return gradient;
                        },
                        borderWidth: 4,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#2497d3',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Profit',
                        data: [28000, 25000, 35000, 40000, 32000, 28000, 45000, 55000, 50000, 62000, 75000, 85000],
                        borderColor: '#3856a3',
                        backgroundColor: 'transparent',
                        borderWidth: 3,
                        borderDash: [5, 5],
                        tension: 0.4,
                        pointRadius: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        grid: { color: '#f1f5f9' },
                        ticks: {
                            callback: (value) => '₹' + value.toLocaleString()
                        }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // 2. Revenue Distribution (Doughnut)
    const distCtx = document.getElementById('distributionChart');
    if (distCtx) {
        const existing = Chart.getChart(distCtx);
        if (existing) existing.destroy();

        new Chart(distCtx, {
            type: 'doughnut',
            data: {
                labels: ['Electronics', 'Services', 'Consulting', 'Retail', 'Others'],
                datasets: [{
                    data: [45, 20, 15, 12, 8],
                    backgroundColor: [
                        '#3856a3',
                        '#2497d3',
                        '#fbcc36',
                        '#dd343a',
                        '#94a3b8'
                    ],
                    hoverOffset: 20,
                    borderRadius: 8,
                    spacing: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { weight: 'bold', size: 10 }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
}
