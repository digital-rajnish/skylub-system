const createQuotationScreen = `
<!-- Main Content Area Wrapper -->
<div class="flex-1 flex flex-col bg-background-light dark:bg-background-dark">
    <!-- Header -->
    <header class="h-20 flex items-center justify-between px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
        <div class="flex items-center gap-4 flex-1">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" onclick="toggleSidebar()">
                <span class="material-symbols-outlined">menu</span>
            </button>
            <h2 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Create Quotation</h2>
            <div class="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-4 hidden lg:block"></div>
            <div class="max-w-md w-full relative hidden lg:block">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
                <input class="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary transition-all" placeholder="Search saved items..." type="text"/>
            </div>
        </div>
        <div class="flex items-center gap-4">
            <button class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 relative text-slate-600 dark:text-slate-400">
                <span class="material-symbols-outlined">notifications</span>
                <span class="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <div class="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <div class="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold cursor-pointer" onclick="navigateTo('settings')">JD</div>
        </div>
    </header>

    <!-- Quotation Form Content -->
    <div class="p-8 flex flex-col items-center">
        <div class="max-w-[1000px] w-full">
            <!-- Breadcrumbs & Title -->
            <div class="flex flex-col gap-2 mb-8">
                <div class="flex items-center gap-2 text-slate-500 text-sm font-medium">
                    <a class="hover:text-primary cursor-pointer" onclick="navigateTo('quotations')">Quotations</a>
                    <span class="material-symbols-outlined text-xs">chevron_right</span>
                    <span class="text-slate-900 dark:text-slate-100">Create New Quotation</span>
                </div>
                <div class="flex justify-between items-end mt-2">
                    <div>
                        <h1 class="text-slate-900 dark:text-slate-100 text-4xl font-black tracking-tight">Create New Quotation</h1>
                        <p class="text-slate-500 text-base mt-1">Generate a professional quotation for your client's approval.</p>
                    </div>
                    <div class="flex gap-3">
                        <button class="flex items-center justify-center rounded-lg h-10 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 transition-colors">
                            <span class="material-symbols-outlined text-lg mr-2">visibility</span> Preview
                        </button>
                        <button class="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors shadow-sm" onclick="navigateTo('quotations')">
                            <span class="material-symbols-outlined text-lg mr-2">send</span> Send Quotation
                        </button>
                    </div>
                </div>
            </div>
            <!-- Digital Paper Quotation -->
            <div class="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <!-- Top Section: Header Info -->
                <div class="p-10 border-b border-slate-100 dark:border-slate-800">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div class="space-y-6">
                            <div>
                                <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Client Selection</label>
                                <div class="relative">
                                    <select id="client-select" class="form-select w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-3">
                                        <option>Search or select a client</option>
                                        <option selected>Supreme Treon Pvt Ltd.</option>
                                        <option>Global Logistics Ltd</option>
                                        <option>Skyline Digital Agency</option>
                                    </select>
                                </div>
                                <button class="mt-2 text-primary text-xs font-bold flex items-center hover:underline" onclick="navigateTo('clients')">
                                    <span class="material-symbols-outlined text-sm mr-1">add_circle</span> Add new client
                                </button>
                            </div>
                            <div class="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700">
                                <p class="text-slate-400 text-sm font-medium">Select a client to see project details...</p>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="col-span-2">
                                <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Quotation Number</label>
                                <input id="quotation-num" class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2 px-3" type="text" value="SLS-1008-50035"/>
                            </div>
                            <div>
                                <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Issue Date</label>
                                <input id="issue-date" class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2 px-3" type="date" value="2026-02-18"/>
                            </div>
                            <div>
                                <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Expiry Date</label>
                                <input class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary py-2 px-3" type="date" value="2023-12-25"/>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Middle Section: Table -->
                <div class="p-0 overflow-x-auto">
                    <table class="w-full border-collapse min-w-[800px]">
                        <thead>
                            <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                                <th class="text-left px-10 py-4 text-slate-500 text-xs font-bold uppercase tracking-wider w-5/12">Item Description</th>
                                <th class="text-center px-4 py-4 text-slate-500 text-xs font-bold uppercase tracking-wider w-1/12">Qty</th>
                                <th class="text-right px-4 py-4 text-slate-500 text-xs font-bold uppercase tracking-wider w-2/12">Unit Price</th>
                                <th class="text-right px-4 py-4 text-slate-500 text-xs font-bold uppercase tracking-wider w-1/12">Tax (%)</th>
                                <th class="text-right px-10 py-4 text-slate-500 text-xs font-bold uppercase tracking-wider w-3/12">Total</th>
                            </tr>
                        </thead>
                        <tbody id="quotation-items" class="divide-y divide-slate-100 dark:divide-slate-800">
                            <!-- Row 1 -->
                            <tr class="item-row">
                                <td class="px-10 py-6">
                                    <input class="item-name w-full bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-slate-100 font-medium" placeholder="Service or product name" type="text" value="High Pressure Motorized Grease Pump"/>
                                    <textarea class="item-description w-full bg-transparent border-none p-0 focus:ring-0 text-slate-500 text-sm mt-1 resize-none h-20" placeholder="Add a short description...">Model- HPMGP-30-01
Reservoir Cap- 30 Kg
Max Pressure – 350 Bar with low level sensor</textarea>
                                </td>
                                <td class="px-4 py-6 align-top">
                                    <input class="item-qty w-full text-center bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-slate-100" type="number" value="2"/>
                                </td>
                                <td class="px-4 py-6 align-top text-right">
                                    <div class="flex items-center justify-end">
                                        <span class="text-slate-400 mr-1">₹</span>
                                        <input class="item-rate w-24 text-right bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-slate-100" type="number" value="165000.00"/>
                                    </div>
                                </td>
                                <td class="px-4 py-6 align-top text-right">
                                    <input class="item-tax w-full text-right bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-slate-100" type="number" value="18"/>
                                </td>
                                <td class="px-10 py-6 align-top text-right text-slate-900 dark:text-slate-100 font-bold item-total">
                                    ₹389,400.00
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="px-10 py-4 border-t border-slate-100 dark:border-slate-800">
                        <button class="flex items-center text-primary font-bold text-sm hover:opacity-80 transition-opacity">
                            <span class="material-symbols-outlined mr-1">add</span> Add New Line Item
                        </button>
                    </div>
                </div>
                <!-- Bottom Section: Summary & Footer -->
                <div class="p-10 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col md:flex-row gap-10">
                    <!-- Notes Section -->
                    <div class="flex-1">
                        <label class="block text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Terms & Conditions</label>
                        <textarea id="terms" class="w-full rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm focus:ring-primary focus:border-primary p-4 h-32" placeholder="This quotation is valid for 30 days. 50% advance payment required.">Delivery- 1 Week
DESPATCH:-BYROAD
FREIGHT: -To You’rea/c
PAYMENT:100 % Against PI
PACKING&FORWARDING:-2 %</textarea>
                    </div>
                    <!-- Financial Summary -->
                    <div class="w-full md:w-80 p-6 rounded-xl bg-[#3856a3] text-white space-y-4 shadow-lg">
                        <div class="flex justify-between items-center text-white/80">
                            <span class="text-sm font-medium">Subtotal</span>
                            <span class="text-base font-semibold">₹5,000.00</span>
                        </div>
                        <div class="flex justify-between items-center text-white/80">
                            <span class="text-sm font-medium">GST (18%)</span>
                            <span class="text-base font-semibold">₹900.00</span>
                        </div>
                        <div class="pt-4 border-t border-white/20 flex justify-between items-center">
                            <span class="text-white text-lg font-black uppercase tracking-wider">Total Amount</span>
                            <span class="text-[#fbcc36] text-2xl font-black">₹5,900.00</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Bottom Sticky-style Actions -->
            <div class="mt-8 mb-10 flex flex-wrap items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg gap-4">
                <div class="flex items-center gap-4">
                    <span class="flex items-center text-slate-500 text-sm">
                        <span class="material-symbols-outlined text-green-500 mr-2">cloud_done</span> Autosaved just now
                    </span>
                </div>
                <div class="flex flex-wrap gap-4">
                    <button class="px-6 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onclick="navigateTo('quotations')">
                        Save as Draft
                    </button>
                    <button class="px-6 py-2.5 rounded-lg border border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-colors" onclick="downloadQuotationPDF()">
                        Download Proposal
                    </button>
                    <button class="px-8 py-2.5 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-[0_4px_14px_0_rgba(19,127,236,0.39)]" onclick="navigateTo('quotations')">
                        Send Quotation
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
`;
