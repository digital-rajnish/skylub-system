const loginScreen = `
<div class="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
    <!-- Navigation -->
    <header class="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div class="flex items-center gap-2">
                <img src="logo.png" alt="SKYLUB System" class="h-10 w-auto">
            </div>
            <nav class="hidden md:flex items-center gap-8">
                <a class="text-sm font-medium hover:text-primary transition-colors" href="#">Features</a>
                <a class="text-sm font-medium hover:text-primary transition-colors" href="#">Pricing</a>
                <a class="text-sm font-medium hover:text-primary transition-colors" href="#">Support</a>
                <a class="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-sm" href="#" onclick="navigateTo('dashboard')">Get Started</a>
            </nav>
        </div>
    </header>
    <!-- Main Content -->
    <main class="flex-grow flex items-center justify-center p-6 sm:p-12">
        <div class="w-full max-w-[1000px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[580px] border border-slate-200 dark:border-slate-800">
            <!-- Branding/Welcome Side -->
            <div class="w-full md:w-1/2 bg-primary/5 dark:bg-primary/10 flex flex-col justify-center p-12 relative overflow-hidden">
                <div class="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                <div class="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
                <div class="relative z-10 space-y-8">
                    <div class="flex items-center gap-3">
                        <img src="logo.png" alt="SKYLUB" class="h-12 w-auto">
                    </div>
                    <div class="space-y-4">
                        <h1 class="text-4xl font-extrabold leading-tight tracking-tight">Welcome Back!</h1>
                        <p class="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-sm">
                            Generate professional quotations and invoices in seconds. Manage your business finances with ease and confidence.
                        </p>
                    </div>
                    <div class="pt-8 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800">
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary text-xl" data-icon="check_circle">check_circle</span>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Automated Billing</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary text-xl" data-icon="check_circle">check_circle</span>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Fast Quotations</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary text-xl" data-icon="check_circle">check_circle</span>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Client Management</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-primary text-xl" data-icon="check_circle">check_circle</span>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Tax Compliance</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Login Form Side -->
            <div class="w-full md:w-1/2 flex flex-col justify-center p-8 sm:p-12 bg-white dark:bg-slate-900">
                <div class="mb-10">
                    <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Sign In</h2>
                    <p class="text-slate-500 dark:text-slate-400 mt-2">Access your professional dashboard</p>
                </div>
                <form class="space-y-6" onsubmit="event.preventDefault(); navigateTo('dashboard')">
                    <div class="space-y-1.5">
                        <label class="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2" for="email">
                            <span class="material-symbols-outlined text-base" data-icon="alternate_email">alternate_email</span>
                            Email Address
                        </label>
                        <input class="w-full h-12 px-4 rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-slate-400" id="email" placeholder="john@company.com" type="email" value="demo@example.com"/>
                    </div>
                    <div class="space-y-1.5">
                        <label class="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between" for="password">
                            <span class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-base" data-icon="lock">lock</span>
                                Password
                            </span>
                            <a class="text-xs text-primary hover:underline" href="#">Forgot password?</a>
                        </label>
                        <div class="relative group">
                            <input class="w-full h-12 px-4 pr-12 rounded-lg bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-slate-400" id="password" placeholder="••••••••" type="password" value="password123"/>
                            <button class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center" type="button">
                                <span class="material-symbols-outlined text-xl" data-icon="visibility">visibility</span>
                            </button>
                        </div>
                    </div>
                    <div class="flex items-center">
                        <input class="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" id="remember" type="checkbox"/>
                        <label class="ml-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer select-none" for="remember">Remember me on this device</label>
                    </div>
                    <button class="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2" type="submit">
                        Log In
                        <span class="material-symbols-outlined text-lg" data-icon="arrow_forward">arrow_forward</span>
                    </button>
                </form>
                <div class="mt-8 text-center">
                    <p class="text-sm text-slate-500 dark:text-slate-400">
                        Don't have an account? 
                        <a class="text-primary font-bold hover:underline ml-1" href="#">Sign Up for free</a>
                    </p>
                </div>
            </div>
        </div>
    </main>
    <!-- Footer -->
    <footer class="p-8 text-center text-slate-400 dark:text-slate-600 text-xs">
        <div class="flex justify-center gap-6 mb-2">
            <a class="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a class="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a class="hover:text-primary transition-colors" href="#">Contact Us</a>
        </div>
        <p>© 2024 QuoteInvoice Pro. All rights reserved.</p>
    </footer>
</div>
`;
