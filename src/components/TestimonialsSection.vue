<template>
  <section id="testimoni" class="py-24 px-4 bg-[--color-bg-subtle]">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <Badge variant="primary" badgeStyle="subtle" class="mb-4">Testimoni</Badge>
        <h2 class="text-4xl font-bold tracking-tight text-[--color-text-primary] mb-4">
          Kata mereka tentang Abadikan
        </h2>
        <p class="text-lg text-[--color-text-secondary]">
          Ribuan pasangan telah mempercayai Abadikan untuk momen spesial mereka.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card
          v-for="t in testimonials"
          :key="t.name"
          variant="default"
          padding="lg"
          radius="xl"
          class="border border-[--color-border] flex flex-col gap-4"
        >
          <!-- Stars -->
          <div class="flex gap-0.5">
            <span v-for="i in 5" :key="i" class="text-yellow-400 text-sm">★</span>
          </div>

          <!-- Quote -->
          <p class="text-sm text-[--color-text-secondary] leading-relaxed flex-1">"{{ t.quote }}"</p>

          <!-- Author -->
          <div class="flex items-center gap-3 pt-2 border-t border-[--color-border]">
            <div class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white"
              :style="`background: ${t.color}`">
              {{ t.name[0] }}
            </div>
            <div>
              <p class="text-sm font-semibold text-[--color-text-primary]">{{ t.name }}</p>
              <p class="text-xs text-[--color-text-secondary]">{{ t.role }}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Badge, Card } from '@abadikan/ds'

const testimonials = [
  {
    quote: 'Abadikan membuat persiapan pernikahan kami jauh lebih mudah. Tamunya pun mudah konfirmasi kehadiran lewat HP.',
    name: 'Rina & Hendra',
    role: 'Menikah Maret 2025',
    color: 'oklch(0.58 0.28 295)',
  },
  {
    quote: 'Desainnya cantik banget, banyak yang tanya buat di mana undangannya. Sangat worth it!',
    name: 'Sari Dewi',
    role: 'Menikah Januari 2025',
    color: 'oklch(0.65 0.20 330)',
  },
  {
    quote: 'Proses pembuatannya cepat dan mudah. Dalam 30 menit undangan sudah jadi dan siap disebar.',
    name: 'Budi Santoso',
    role: 'Menikah April 2025',
    color: 'oklch(0.60 0.18 200)',
  },
]
</script>
