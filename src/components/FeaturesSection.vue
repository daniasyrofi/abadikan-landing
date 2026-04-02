<template>
  <section id="fitur" class="py-24 px-4">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-16">
        <Badge variant="primary" badgeStyle="subtle" class="mb-4">Fitur Unggulan</Badge>
        <h2 class="text-4xl font-bold tracking-tight text-[--color-text-primary] mb-4">
          Semua yang kamu butuhkan
        </h2>
        <p class="text-lg text-[--color-text-secondary] max-w-xl mx-auto">
          Dari desain hingga RSVP, kami siapkan semua tools untuk membuat undanganmu sempurna.
        </p>
      </div>

      <!-- Feature grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Card
          v-for="feature in features"
          :key="feature.title"
          variant="default"
          padding="lg"
          radius="xl"
          hoverable
          class="border border-[--color-border]"
        >
          <div class="flex flex-col gap-3">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
              :style="`background: ${feature.iconBg}`">
              {{ feature.icon }}
            </div>
            <h3 class="font-semibold text-[--color-text-primary]">{{ feature.title }}</h3>
            <p class="text-sm text-[--color-text-secondary] leading-relaxed">{{ feature.desc }}</p>
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Badge, Card } from '@abadikan/ds'

const features = [
  {
    icon: '🎨',
    iconBg: 'oklch(0.95 0.06 295)',
    title: 'Desain yang Elegan',
    desc: 'Pilih dari puluhan tema premium yang dirancang oleh desainer profesional.',
  },
  {
    icon: '📱',
    iconBg: 'oklch(0.95 0.05 200)',
    title: 'Responsif di Semua Perangkat',
    desc: 'Undangan tampil sempurna di HP, tablet, maupun komputer tamu-tamumu.',
  },
  {
    icon: '✉️',
    iconBg: 'oklch(0.95 0.05 150)',
    title: 'RSVP & Konfirmasi',
    desc: 'Kelola kehadiran tamu dengan mudah, lengkap dengan notifikasi real-time.',
  },
  {
    icon: '🎵',
    iconBg: 'oklch(0.95 0.05 60)',
    title: 'Musik Latar',
    desc: 'Tambahkan lagu favorit kalian untuk menciptakan suasana yang romantis.',
  },
  {
    icon: '📸',
    iconBg: 'oklch(0.95 0.05 330)',
    title: 'Galeri Foto',
    desc: 'Tampilkan momen indah perjalanan cinta kalian dalam galeri yang cantik.',
  },
  {
    icon: '🗺️',
    iconBg: 'oklch(0.95 0.05 40)',
    title: 'Peta Lokasi',
    desc: 'Integrasi Google Maps agar tamu mudah menemukan lokasi acara.',
  },
]
</script>
