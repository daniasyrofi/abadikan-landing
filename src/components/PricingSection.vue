<template>
  <section id="harga" class="py-24 px-4">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-16">
        <Badge variant="primary" badgeStyle="subtle" class="mb-4">Harga</Badge>
        <h2 class="text-4xl font-bold tracking-tight text-[--color-text-primary] mb-4">
          Harga yang terjangkau
        </h2>
        <p class="text-lg text-[--color-text-secondary]">
          Mulai gratis, upgrade kapan saja.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Free -->
        <Card variant="outlined" padding="lg" radius="xl" class="border border-[--color-border]">
          <div class="flex flex-col gap-6">
            <div>
              <p class="text-sm font-medium text-[--color-text-secondary] mb-1">Gratis</p>
              <p class="text-4xl font-bold text-[--color-text-primary]">Rp 0</p>
              <p class="text-sm text-[--color-text-secondary] mt-1">Selamanya gratis</p>
            </div>
            <ul class="flex flex-col gap-2.5">
              <li v-for="f in freeFeatures" :key="f" class="flex items-center gap-2 text-sm text-[--color-text-secondary]">
                <span class="text-green-500 font-bold">✓</span> {{ f }}
              </li>
            </ul>
            <Button variant="outline" fullWidth as="a" href="#daftar">Mulai Gratis</Button>
          </div>
        </Card>

        <!-- Premium -->
        <Card variant="elevated" padding="lg" radius="xl" class="border-2 relative overflow-hidden"
          style="border-color: oklch(0.58 0.28 295)">
          <div class="absolute top-4 right-4">
            <Badge variant="primary" badgeStyle="solid" size="sm">Populer</Badge>
          </div>
          <div class="flex flex-col gap-6">
            <div>
              <p class="text-sm font-medium text-[--color-text-secondary] mb-1">Premium</p>
              <p class="text-4xl font-bold text-[--color-text-primary]">Rp 149k</p>
              <p class="text-sm text-[--color-text-secondary] mt-1">Sekali bayar, seumur hidup</p>
            </div>
            <ul class="flex flex-col gap-2.5">
              <li v-for="f in premiumFeatures" :key="f" class="flex items-center gap-2 text-sm text-[--color-text-secondary]">
                <span class="font-bold" style="color: oklch(0.58 0.28 295)">✓</span> {{ f }}
              </li>
            </ul>
            <Button variant="primary" fullWidth as="a" href="#daftar">Pilih Premium</Button>
          </div>
        </Card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Badge, Button, Card } from '@abadikan/ds'

const freeFeatures = [
  '1 undangan aktif',
  'Tema dasar',
  'RSVP hingga 50 tamu',
  'Subdomain abadikan.id',
]

const premiumFeatures = [
  'Undangan tidak terbatas',
  'Semua tema premium',
  'RSVP tidak terbatas',
  'Domain custom',
  'Galeri foto & video',
  'Musik latar',
  'Laporan tamu lengkap',
  'Prioritas dukungan',
]
</script>
