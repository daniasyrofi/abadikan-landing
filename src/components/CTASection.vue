<template>
  <section class="py-24 px-4">
    <div class="max-w-3xl mx-auto">
      <Card variant="elevated" padding="lg" radius="xl" class="overflow-hidden relative">
        <!-- Background -->
        <div class="absolute inset-0 pointer-events-none" aria-hidden="true"
          style="background: linear-gradient(135deg, oklch(0.58 0.28 295 / 0.08), oklch(0.65 0.20 330 / 0.08))">
        </div>

        <div class="relative z-10 text-center flex flex-col items-center gap-6 py-8">
          <div class="text-4xl">💍</div>
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-[--color-text-primary]">
            Siap untuk mengabadikan momen spesialmu?
          </h2>
          <p class="text-[--color-text-secondary] max-w-lg">
            Bergabung dengan ribuan pasangan yang sudah mempercayai Abadikan.
            Mulai gratis, tanpa kartu kredit.
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" as="a" href="#daftar">
              Buat Undangan Gratis
            </Button>
            <Button variant="outline" size="lg" as="a" href="#tema">
              Lihat Contoh
            </Button>
          </div>
        </div>
      </Card>
    </div>
  </section>
</template>

<script setup>
import { Button, Card } from '@abadikan/ds'
</script>
