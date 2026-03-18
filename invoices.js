const invoicesScreen = `
<main class="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Invoices</h2>
        </div>
        <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:block">Time:</span>
                <select class="bg-white dark:bg-slate-800 border border-[#3856a3]/20 rounded-lg text-xs px-3 py-1.5 focus:ring-1 focus:ring-[#3856a3] font-bold text-[#3856a3]" onchange="toggleCustomDate(this)">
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
            </div>
            <button class="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative">
                <span class="material-symbols-outlined">notifications</span>
                <span class="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <button class="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all shadow-sm" onclick="navigateTo('create-invoice')">
                <span class="material-symbols-outlined text-xl">add</span>
                Create New Invoice
            </button>
        </div>
    </header>
    <!-- Content -->
    <div class="flex-1 overflow-y-auto p-8">
        <!-- Stats Overview -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-[#dd343a] p-5 rounded-xl border border-[#dd343a] shadow-md text-white">
                <p class="text-white/80 text-sm font-medium mb-1">Total Outstanding</p>
                <h3 class="text-2xl font-bold">₹245,800.00</h3>
                <p class="text-xs text-white mt-2 font-medium flex items-center gap-1">
                    <span class="material-symbols-outlined text-sm">trending_up</span> +8% from last month
                </p>
            </div>
            <div class="bg-[#2497d3] p-5 rounded-xl border border-[#2497d3] shadow-md text-white">
                <p class="text-white/80 text-sm font-medium mb-1">Paid Invoices</p>
                <h3 class="text-2xl font-bold">1,240</h3>
                <p class="text-xs text-white/60 mt-2 font-medium">₹45,280.00 this month</p>
            </div>
            <div class="bg-[#fbcc36] p-5 rounded-xl border border-[#fbcc36] shadow-md text-slate-900">
                <p class="text-slate-900/80 text-sm font-medium mb-1">Overdue Invoices</p>
                <h3 class="text-2xl font-bold">12</h3>
                <div class="w-full bg-slate-900/20 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div class="bg-slate-900 h-full w-[25%]"></div>
                </div>
            </div>
            <div class="bg-[#3856a3] p-5 rounded-xl border border-[#3856a3] shadow-md text-white">
                <p class="text-white/80 text-sm font-medium mb-1">Avg. Invoice Value</p>
                <h3 class="text-2xl font-bold">₹12,450.00</h3>
                <p class="text-xs text-white/60 mt-2 font-medium">Across all clients</p>
            </div>
        </div>
        <!-- Filters and Table Card -->
        <div class="bg-white dark:bg-slate-900/50 rounded-xl border-2 border-[#3856a3]/20 shadow-md overflow-hidden">
            <!-- Table Header/Filters -->
            <div class="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                <div class="flex flex-wrap items-center gap-2">
                    <button class="px-4 py-1.5 text-sm font-semibold rounded-full bg-primary text-white">All</button>
                    <button class="px-4 py-1.5 text-sm font-medium rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800">Paid</button>
                    <button class="px-4 py-1.5 text-sm font-medium rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800">Pending</button>
                    <button class="px-4 py-1.5 text-sm font-medium rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800">Overdue</button>
                    <button class="px-4 py-1.5 text-sm font-medium rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800">Draft</button>
                </div>
                <div class="flex items-center gap-3">
                    <div class="relative">
                        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">calendar_today</span>
                        <input class="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-300 focus:ring-primary focus:border-primary w-64" placeholder="Select date range" type="text"/>
                    </div>
                    <div class="relative flex-1 lg:w-72">
                        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                        <input class="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-300 focus:ring-primary focus:border-primary w-full" placeholder="Search invoice ID or client..." type="text"/>
                    </div>
                    <button class="p-2 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                        <span class="material-symbols-outlined">filter_list</span>
                    </button>
                </div>
            </div>
            <!-- Data Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="border-b border-slate-200 dark:border-slate-800">
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Invoice ID</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Client Name</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Issue Date</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Total Amount</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                            <th class="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td class="px-6 py-4">
                                <span class="text-sm font-bold text-primary">#INV-2024-001</span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">AS</div>
                                    <span class="text-sm font-medium text-slate-900 dark:text-slate-100">Acme Solutions</span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-sm text-slate-600 dark:text-slate-400">Oct 12, 2023</span>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-sm font-semibold text-slate-900 dark:text-slate-100">₹2,400.00</span>
                            </td>
                            <td class="px-6 py-4">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    Paid
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end gap-2">
                                    <button class="p-1.5 text-slate-400 hover:text-primary transition-colors" title="View">
                                        <span class="material-symbols-outlined text-lg">visibility</span>
                                    </button>
                                    <button class="p-1.5 text-slate-400 hover:text-primary transition-colors" title="Download">
                                        <span class="material-symbols-outlined text-lg">download</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td class="px-6 py-4">
                                <span class="text-sm font-bold text-primary">#INV-2024-002</span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="size-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">SI</div>
                                    <span class="text-sm font-medium text-slate-900 dark:text-slate-100">Stark Industries</span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-sm text-slate-600 dark:text-slate-400">Oct 14, 2023</span>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-sm font-semibold text-slate-900 dark:text-slate-100">₹4,850.00</span>
                            </td>
                            <td class="px-6 py-4">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                                    Pending
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end gap-2">
                                    <button class="p-1.5 text-slate-400 hover:text-primary transition-colors" title="View">
                                        <span class="material-symbols-outlined text-lg">visibility</span>
                                    </button>
                                    <button class="p-1.5 text-slate-400 hover:text-primary transition-colors" title="Edit">
                                        <span class="material-symbols-outlined text-lg">edit</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</main>
`;
