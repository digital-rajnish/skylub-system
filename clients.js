const clientsScreen = `
<main class="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Clients</h2>
        </div>
        <div class="flex items-center gap-4">
            <select class="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm px-4 py-2 focus:ring-2 focus:ring-primary font-bold text-[#3856a3]" onchange="toggleCustomDate(this)">
                <option>Last 30 Days</option>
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
            <button class="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all shadow-sm" onclick="navigateTo('create-client')">
                <span class="material-symbols-outlined text-xl">add</span>
                Add New Client
            </button>
        </div>
    </header>
    <!-- Scrollable Content -->
    <div class="flex-1 overflow-y-auto p-8 space-y-6">
        <!-- Stats Summary -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-[#2497d3] p-6 rounded-xl border border-[#2497d3] shadow-md flex items-center gap-4 text-white">
                <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <span class="material-symbols-outlined">group</span>
                </div>
                <div>
                    <p class="text-sm text-white/80 font-medium">Total Clients</p>
                    <h3 class="text-2xl font-bold">136</h3>
                </div>
            </div>
            <div class="bg-[#fbcc36] p-6 rounded-xl border border-[#fbcc36] shadow-md flex items-center gap-4 text-slate-900">
                <div class="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center text-slate-900">
                    <span class="material-symbols-outlined">check_circle</span>
                </div>
                <div>
                    <p class="text-sm text-slate-900/80 font-medium">Active Clients</p>
                    <h3 class="text-2xl font-bold">124</h3>
                </div>
            </div>
            <div class="bg-[#dd343a] p-6 rounded-xl border border-[#dd343a] shadow-md flex items-center gap-4 text-white">
                <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <span class="material-symbols-outlined">pause_circle</span>
                </div>
                <div>
                    <p class="text-sm text-white/80 font-medium">Inactive Clients</p>
                    <h3 class="text-2xl font-bold">12</h3>
                </div>
            </div>
        </div>
        <!-- Table Controls -->
        <div class="bg-white dark:bg-slate-900/50 rounded-xl border border-[#3856a3]/20 dark:border-[#3856a3]/10 shadow-sm overflow-hidden">
            <div class="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="relative flex-1 max-w-md">
                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                    <input class="w-full pl-10 pr-4 py-2 bg-[#7ecaeb]/10 border-none rounded-lg focus:ring-2 focus:ring-primary text-sm" placeholder="Search clients..." type="text"/>
                </div>
            </div>
            <!-- Client Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Client Name</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Company</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Email</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Revenue</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">JD</div>
                                    <span class="font-medium text-sm">Jane Doe</span>
                                </div>
                            </td>
                            <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">Nebula Systems</td>
                            <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">jane@nebula.com</td>
                            <td class="px-6 py-4 text-sm font-bold text-right">₹12,450.00</td>
                            <td class="px-6 py-4">
                                <span class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Active</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</main>
`;
