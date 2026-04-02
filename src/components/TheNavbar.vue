<template>
  <header class="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
    <nav
      class="w-full max-w-5xl flex items-center justify-between px-5 h-14 rounded-2xl transition-all duration-300"
      :class="scrolled
        ? 'bg-white/80 backdrop-blur-md border border-[--color-border] shadow-md'
        : 'bg-transparent'"
    >
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2 font-semibold text-[--color-text-primary] no-underline">
        <span class="text-lg tracking-tight">abadikan</span>
      </a>

      <!-- Nav links -->
      <div class="hidden md:flex items-center gap-1">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          class="px-3 py-1.5 text-sm text-[--color-text-secondary] hover:text-[--color-text-primary] rounded-lg hover:bg-[--color-bg-subtle] transition-colors no-underline"
        >
          {{ link.label }}
        </a>
      </div>

      <!-- CTA -->
      <div class="flex items-center gap-2">
        <Button variant="ghost" size="sm" as="a" href="#login">Masuk</Button>
        <Button variant="primary" size="sm" as="a" href="#daftar">Mulai Gratis</Button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Button } from '@abadikan/ds'

const scrolled = ref(false)

const links = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Tema', href: '#tema' },
  { label: 'Harga', href: '#harga' },
  { label: 'Testimoni', href: '#testimoni' },
]

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
