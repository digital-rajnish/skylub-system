const inventoryScreen = `
<main class="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0">
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Inventory</h2>
        </div>
        <div class="flex items-center gap-4">
            <button class="bg-[#3856a3] hover:bg-[#3856a3]/90 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-md">
                <span class="material-symbols-outlined text-xl">add</span>
                Add New Item
            </button>
        </div>
    </header>
    
    <div class="flex-1 overflow-y-auto p-8">
        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="bg-[#2497d3] p-5 rounded-xl text-white shadow-lg">
                <p class="text-white/80 text-xs font-bold uppercase mb-1">Total Products</p>
                <h3 class="text-2xl font-black">142</h3>
            </div>
            <div class="bg-[#fbcc36] p-5 rounded-xl text-slate-900 shadow-lg">
                <p class="text-slate-900/80 text-xs font-bold uppercase mb-1">Low Stock</p>
                <h3 class="text-2xl font-black">12</h3>
            </div>
            <div class="bg-[#dd343a] p-5 rounded-xl text-white shadow-lg">
                <p class="text-white/80 text-xs font-bold uppercase mb-1">Stock Value</p>
                <h3 class="text-2xl font-black">₹8,42,000.00</h3>
            </div>
        </div>

        <!-- Table -->
        <div class="bg-white dark:bg-slate-900 rounded-2xl border-2 border-[#3856a3]/10 shadow-xl overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 flex justify-between items-center">
                <div class="relative w-72">
                    <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                    <input class="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-lg text-sm" placeholder="Search items...">
                </div>
                <button class="p-2 border rounded-lg text-slate-600"><span class="material-symbols-outlined">filter_list</span></button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead class="bg-slate-50 text-slate-500 uppercase text-[10px] font-black tracking-widest">
                        <tr>
                            <th class="px-6 py-4">Item Name</th>
                            <th class="px-6 py-4">Category</th>
                            <th class="px-6 py-4">Price</th>
                            <th class="px-6 py-4">Stock</th>
                            <th class="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 font-bold text-slate-900">High Pressure Motorized Grease Pump</td>
                            <td class="px-6 py-4 text-sm text-slate-500">Pumps</td>
                            <td class="px-6 py-4 text-sm font-bold text-primary">₹1,65,000.00</td>
                            <td class="px-6 py-4"><span class="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">42 Unit</span></td>
                            <td class="px-6 py-4 text-right">
                                <button class="text-slate-400 hover:text-primary"><span class="material-symbols-outlined">edit</span></button>
                            </td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 font-bold text-slate-900">Oil Bucket Pump - Manual</td>
                            <td class="px-6 py-4 text-sm text-slate-500">Manual Tools</td>
                            <td class="px-6 py-4 text-sm font-bold text-primary">₹4,500.00</td>
                            <td class="px-6 py-4"><span class="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs font-bold">12 Unit</span></td>
                            <td class="px-6 py-4 text-right">
                                <button class="text-slate-400 hover:text-primary"><span class="material-symbols-outlined">edit</span></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</main>
`;
