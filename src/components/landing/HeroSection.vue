<template>
  <section class="relative bg-dark-bg border-b border-dark-border overflow-hidden">
    <!-- Technical Grid Background -->
    <div class="absolute inset-0 bg-tech-grid pointer-events-none"></div>

    <!-- Main Hero Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-24 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

        <!-- Left: Headline & Actions -->
        <div class="lg:col-span-6 space-y-7 text-left">
          <!-- Eyebrow Tag -->
          <div class="inline-flex items-center gap-2.5 border border-dark-border bg-dark-surface px-3 py-1.5 rounded-[2px]">
            <span class="w-1.5 h-1.5 bg-brand-500"></span>
            <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
              Acesso Remoto para Proxmox VE
            </span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-ice">
            Seus containers<br />
            de qualquer<br />
            lugar<span class="inline-block w-2.5 h-2.5 bg-brand-500 ml-1 align-baseline"></span>
          </h1>

          <p class="text-base text-neutral-400 max-w-md leading-relaxed font-normal">
            Conecte sua infraestrutura local ao LXC Connect. Acesse seus containers de qualquer lugar de forma segura.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <router-link to="/register">
              <Button variant="primary" size="lg" class="gap-2">
                Começar agora
                <ArrowRight class="w-4 h-4" />
              </Button>
            </router-link>

            <router-link to="/como-funciona">
              <Button variant="secondary" size="lg">
                Ver como funciona
              </Button>
            </router-link>
          </div>
        </div>

        <!-- Right: Technical Topology Diagram -->
        <div class="lg:col-span-6">
          <div class="bg-dark-surface border border-dark-border rounded-[2px]">
            <!-- Topology Header -->
            <div class="flex items-center justify-between px-5 py-3.5 border-b border-dark-border font-mono text-[10px] tracking-[0.14em] uppercase">
              <span class="text-neutral-500">Topologia · Proxmox-Casa</span>
              <span class="inline-flex items-center gap-2 text-brand-500">
                <span class="w-1.5 h-1.5 bg-brand-500"></span>
                P2P Ativo
              </span>
            </div>

            <!-- Topology Canvas -->
            <div class="p-6 space-y-6">
              <!-- Control Plane Node (Top Center) -->
              <div class="flex flex-col items-center">
                <div class="w-48 bg-dark-card border border-dark-border rounded-[2px] px-4 py-3 text-center">
                  <Cloud class="w-4 h-4 text-neutral-400 mx-auto mb-1.5" />
                  <div class="text-xs font-semibold text-ice">LXC Connect Cloud</div>
                  <div class="font-mono text-[10px] text-neutral-500 mt-0.5">valida token</div>
                </div>

                <!-- Control Plane Dashed Connectors -->
                <div class="w-full max-w-md grid grid-cols-2 px-10">
                  <div class="border-l border-t border-dashed border-dark-strong h-8 relative">
                    <span class="absolute left-2 top-3 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                      Token
                    </span>
                  </div>
                  <div class="border-r border-t border-dashed border-dark-strong h-8 relative">
                    <span class="absolute right-2 top-3 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                      Saída
                    </span>
                  </div>
                </div>
              </div>

              <!-- Data Plane Row: Client <-> P2P Direct <-> Proxmox VE -->
              <div class="grid grid-cols-1 sm:grid-cols-11 items-center gap-3">
                <!-- Client Node -->
                <div class="sm:col-span-4 bg-dark-card border border-dark-border rounded-[2px] px-4 py-3.5 text-center">
                  <Laptop class="w-4 h-4 text-neutral-400 mx-auto mb-1.5" />
                  <div class="text-xs font-semibold text-ice">Client</div>
                  <div class="font-mono text-[10px] text-neutral-500 mt-0.5">4G / Wi-Fi</div>
                </div>

                <!-- Direct P2P Link -->
                <div class="sm:col-span-3 flex items-center justify-center relative py-2 sm:py-0">
                  <div class="hidden sm:block absolute inset-x-0 h-[2px] bg-brand-500"></div>
                  <span class="relative z-10 bg-brand-500 text-dark-bg font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px] whitespace-nowrap">
                    P2P Direto
                  </span>
                </div>

                <!-- Proxmox VE Node -->
                <div class="sm:col-span-4 bg-dark-card border border-brand-500/70 rounded-[2px] px-4 py-3.5 text-center">
                  <Cpu class="w-4 h-4 text-brand-500 mx-auto mb-1.5" />
                  <div class="text-xs font-semibold text-ice">Proxmox VE</div>
                  <div class="font-mono text-[10px] text-neutral-500 mt-0.5">sem IP público</div>
                </div>
              </div>

              <!-- LXC Containers Strip -->
              <div class="grid grid-cols-3 border-t border-dark-border pt-4 gap-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    <span class="w-1.5 h-1.5 bg-brand-500"></span>
                    LXC 100
                  </div>
                  <div class="text-xs font-semibold text-ice">Web App</div>
                </div>
                <div class="space-y-1 border-l border-dark-border pl-3">
                  <div class="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    <span class="w-1.5 h-1.5 bg-neutral-600"></span>
                    LXC 101
                  </div>
                  <div class="text-xs font-semibold text-ice">PostgreSQL</div>
                </div>
                <div class="space-y-1 border-l border-dark-border pl-3">
                  <div class="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    <span class="w-1.5 h-1.5 bg-neutral-600"></span>
                    LXC 102
                  </div>
                  <div class="text-xs font-semibold text-ice">Docker</div>
                </div>
              </div>
            </div>

            <!-- Topology Legend Footer -->
            <div class="px-5 py-3 border-t border-dark-border flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
              <span class="inline-flex items-center gap-2">
                <span class="w-4 h-[2px] bg-brand-500"></span>
                Dados
              </span>
              <span class="inline-flex items-center gap-2">
                <span class="w-4 border-t border-dashed border-neutral-500"></span>
                Controle
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Bottom 3-Column Feature Strip -->
    <div class="border-t border-dark-border bg-dark-bg relative z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-border">
          <div class="py-6 md:pr-8 flex items-center gap-4">
            <div class="w-9 h-9 border border-dark-border bg-dark-surface rounded-[2px] flex items-center justify-center text-brand-500 flex-shrink-0">
              <Network class="w-4 h-4" />
            </div>
            <div>
              <div class="text-sm font-semibold text-ice">Sem NAT</div>
              <div class="font-mono text-xs text-neutral-500">Zero Port Forwarding</div>
            </div>
          </div>

          <div class="py-6 md:px-8 flex items-center gap-4">
            <div class="w-9 h-9 border border-dark-border bg-dark-surface rounded-[2px] flex items-center justify-center text-brand-500 flex-shrink-0">
              <Lock class="w-4 h-4" />
            </div>
            <div>
              <div class="text-sm font-semibold text-ice">Túnel Privado</div>
              <div class="font-mono text-xs text-neutral-500">Criptografia P2P</div>
            </div>
          </div>

          <div class="py-6 md:pl-8 flex items-center gap-4">
            <div class="w-9 h-9 border border-dark-border bg-dark-surface rounded-[2px] flex items-center justify-center text-brand-500 flex-shrink-0">
              <Timer class="w-4 h-4" />
            </div>
            <div>
              <div class="text-sm font-semibold text-ice">Setup Rápido</div>
              <div class="font-mono text-xs text-neutral-500">Token de instalação único</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, Cloud, Laptop, Cpu, Network, Lock, Timer } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
</script>
