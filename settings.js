const settingsScreen = `
<main class="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 flex items-center justify-between px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Company Settings</h2>
        </div>
    </header>
    <!-- Scrollable Body -->
    <div class="flex-1 overflow-y-auto p-8">
        <div class="max-w-5xl mx-auto">
            <div class="mb-8">
                <h1 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Profile & Preferences</h1>
                <p class="text-slate-400 text-sm font-medium">Update your business details and default configuration.</p>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Left Column -->
                <div class="lg:col-span-1 space-y-6">
                    <div class="bg-[#2497d3] p-6 rounded-2xl border border-[#2497d3] shadow-lg text-center text-white">
                        <div class="size-20 bg-white/20 text-white rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/30">
                            <span class="material-symbols-outlined text-4xl">store</span>
                        </div>
                        <h3 class="text-xl font-black mb-1 tracking-tighter">Skylub Systems</h3>
                        <p class="text-xs text-white/70 mb-4 font-bold uppercase tracking-widest leading-none">Established 2003</p>
                        <button class="w-full py-2 bg-white/10 hover:bg-white/20 text-sm font-bold rounded-lg transition-colors border border-white/20">Change Logo</button>
                    </div>
                </div>
                <!-- Right Column -->
                <div class="lg:col-span-2 space-y-8">
                    <section class="bg-white dark:bg-slate-900 p-8 rounded-2xl border-2 border-[#3856a3]/10 shadow-xl">
                        <h3 class="text-xl font-black text-[#3856a3] mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-2 uppercase tracking-tight">
                            <span class="material-symbols-outlined">info</span>
                            Business Information
                        </h3>
                        <div class="grid gap-6">
                            <div>
                                <label class="block text-sm font-semibold mb-2">Company Name</label>
                                <input class="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4" type="text" value="Acme Solutions Ltd."/>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2">Email Address</label>
                                <input class="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-4" type="email" value="billing@acme.com"/>
                            </div>
                        </div>
                    </section>
                    <div class="flex justify-end gap-4">
                        <button class="px-8 py-3 text-sm font-bold rounded-lg cursor-pointer" onclick="navigateTo('dashboard')">Cancel</button>
                        <button class="px-10 py-3 bg-primary text-white text-sm font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all" onclick="navigateTo('dashboard')">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
`;
