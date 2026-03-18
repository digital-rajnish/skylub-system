const createClientScreen = `
<div class="flex-1 flex flex-col bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 flex items-center justify-between px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Add New Client</h2>
        </div>
        <div class="flex items-center gap-4">
            <button class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 relative text-slate-600 dark:text-slate-400">
                <span class="material-symbols-outlined">notifications</span>
            </button>
            <div class="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold cursor-pointer" onclick="navigateTo('settings')">JD</div>
        </div>
    </header>

    <!-- Client Form Content -->
    <div class="p-8 flex flex-col items-center">
        <div class="max-w-[800px] w-full">
            <!-- Breadcrumbs -->
            <div class="flex items-center gap-2 text-slate-500 text-sm font-medium mb-8">
                <a class="hover:text-primary cursor-pointer" onclick="navigateTo('clients')">Clients</a>
                <span class="material-symbols-outlined text-xs">chevron_right</span>
                <span class="text-slate-900 dark:text-slate-100">Add New Client</span>
            </div>

            <!-- Form Card -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border-2 border-[#3856a3]/20 overflow-hidden">
                <div class="bg-[#3856a3] p-8 text-white">
                    <h3 class="text-2xl font-black tracking-tighter">Client Information</h3>
                    <p class="text-white/70 text-sm">Fill in the primary details for your new business partner.</p>
                </div>
                <div class="p-8 border-b border-slate-100 dark:border-slate-800">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Full Name</label>
                            <input class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2.5 px-4" placeholder="e.g. John Doe" type="text"/>
                        </div>
                        <div>
                            <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Company Name</label>
                            <input class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2.5 px-4" placeholder="e.g. Acme Corp" type="text"/>
                        </div>
                        <div>
                            <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
                            <input class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2.5 px-4" placeholder="john@example.com" type="email"/>
                        </div>
                        <div>
                            <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Phone Number</label>
                            <input class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2.5 px-4" placeholder="+91 00000 00000" type="tel"/>
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Address</label>
                            <textarea class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2.5 px-4 h-24" placeholder="Client's billing address..."></textarea>
                        </div>
                    </div>
                </div>
                
                <div class="p-8 bg-slate-50/50 dark:bg-slate-800/30 flex justify-end gap-4">
                    <button class="px-6 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onclick="navigateTo('clients')">
                        Cancel
                    </button>
                    <button class="px-8 py-2.5 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-md" onclick="navigateTo('clients')">
                        Save Client
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
`;
