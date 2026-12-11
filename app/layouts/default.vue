<!-- layouts/default.vue -->
<template>
    <div class="min-h-screen flex flex-col bg-[#F5F8FC] text-slate-800 font-sans antialiased">
        <appheader />
        <main class="flex-1">
            <slot />
        </main>
        <appfooter />
    </div>
</template>