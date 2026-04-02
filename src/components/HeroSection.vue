<template>
  <section class="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
    <!-- Background gradient blobs -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
        style="background: radial-gradient(circle, oklch(0.58 0.28 295), transparent)"></div>
      <div class="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
        style="background: radial-gradient(circle, oklch(0.65 0.20 330), transparent)"></div>
    </div>

    <div class="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
      <!-- Badge -->
      <Badge variant="primary" badgeStyle="subtle">
        <span class="flex items-center gap-1.5">
          <span>✨</span> Platform undangan digital #1 di Indonesia
        </span>
      </Badge>

      <!-- Headline -->
      <h1 class="text-5xl md:text-6xl font-bold leading-tight tracking-tight text-[--color-text-primary]">
        Undangan digital
        <span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, oklch(0.58 0.28 295), oklch(0.65 0.20 330))">
          yang tak terlupakan
        </span>
      </h1>

      <!-- Subheading -->
      <p class="text-lg md:text-xl text-[--color-text-secondary] max-w-2xl leading-relaxed">
        Buat undangan pernikahan, ulang tahun, dan acara spesialmu dengan desain elegan.
        Bagikan dalam hitungan menit, abadikan momen selamanya.
      </p>

      <!-- CTA buttons -->
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button variant="primary" size="lg" as="a" href="#daftar">
          Buat Undangan Sekarang
        </Button>
        <Button variant="outline" size="lg" as="a" href="#tema">
          Lihat Tema
        </Button>
      </div>

      <!-- Social proof -->
      <div class="flex items-center gap-4 pt-4 text-sm text-[--color-text-secondary]">
        <div class="flex -space-x-2">
          <div v-for="i in 4" :key="i"
            class="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-white"
            :style="`background: oklch(${0.55 + i * 0.05} 0.2 ${270 + i * 20})`">
            {{ ['A','B','R','D'][i-1] }}
          </div>
        </div>
        <span>Dipercaya <strong class="text-[--color-text-primary]">10.000+</strong> pasangan</span>
      </div>
    </div>

    <!-- Preview card -->
    <div class="relative z-10 mt-16 w-full max-w-4xl mx-auto">
      <Card variant="elevated" padding="none" radius="xl" class="overflow-hidden border border-[--color-border]">
        <div class="bg-gradient-to-br from-purple-50 to-pink-50 h-72 flex items-center justify-center">
          <div class="text-center px-8">
            <p class="text-4xl mb-3">💍</p>
            <p class="text-2xl font-semibold text-[--color-text-primary]">Budi & Sari</p>
            <p class="text-[--color-text-secondary] mt-1">Sabtu, 14 Juni 2025</p>
            <Divider class="my-4" />
            <p class="text-sm text-[--color-text-secondary]">Ballroom Hotel Indonesia, Jakarta</p>
          </div>
        </div>
      </Card>
    </div>
  </section>
</template>

<script setup>
import { Badge, Button, Card, Divider } from '@abadikan/ds'
</script>
