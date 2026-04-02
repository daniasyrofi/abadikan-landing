<template>
  <footer class="border-t border-[--color-border] py-12 px-4">
    <div class="max-w-5xl mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <!-- Brand -->
        <div class="col-span-2 md:col-span-1">
          <p class="font-semibold text-[--color-text-primary] mb-2">abadikan</p>
          <p class="text-sm text-[--color-text-secondary] leading-relaxed">
            Platform undangan digital yang elegan dan mudah digunakan.
          </p>
        </div>

        <!-- Links -->
        <div v-for="group in links" :key="group.title">
          <p class="text-sm font-semibold text-[--color-text-primary] mb-3">{{ group.title }}</p>
          <ul class="flex flex-col gap-2">
            <li v-for="link in group.items" :key="link.label">
              <a :href="link.href" class="text-sm text-[--color-text-secondary] hover:text-[--color-text-primary] transition-colors no-underline">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Divider />

      <div class="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 text-sm text-[--color-text-secondary]">
        <p>© 2025 Abadikan. Hak cipta dilindungi.</p>
        <div class="flex gap-4">
          <a href="#" class="hover:text-[--color-text-primary] transition-colors no-underline">Privasi</a>
          <a href="#" class="hover:text-[--color-text-primary] transition-colors no-underline">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Divider } from '@abadikan/ds'

const links = [
  {
    title: 'Produk',
    items: [
      { label: 'Fitur', href: '#fitur' },
      { label: 'Tema', href: '#tema' },
      { label: 'Harga', href: '#harga' },
    ],
  },
  {
    title: 'Perusahaan',
    items: [
      { label: 'Tentang Kami', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Karir', href: '#' },
    ],
  },
  {
    title: 'Dukungan',
    items: [
      { label: 'Pusat Bantuan', href: '#' },
      { label: 'Hubungi Kami', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
]
</script>
