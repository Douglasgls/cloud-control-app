<template>
  <section id="demonstracao" class="scroll-mt-16 py-20 lg:py-24 bg-dark-bg border-b border-dark-border">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

      <!-- Section Header -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-500 pt-2">
          01 / Demonstração
        </div>
        <div class="lg:col-span-9 space-y-3">
          <h2 class="text-3xl sm:text-4xl font-bold text-ice tracking-tight leading-tight">
            A diferença no acesso à sua<br class="hidden sm:inline" /> infraestrutura
          </h2>
          <p class="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Veja como a ponte segura conecta seu dispositivo diretamente ao seu Proxmox VE.
          </p>
        </div>
      </div>

      <!-- Side-by-side Architectural Comparison -->
      <div class="grid grid-cols-1 lg:grid-cols-2 border border-dark-border bg-dark-surface rounded-[2px] divide-y lg:divide-y-0 lg:divide-x divide-dark-border">

        <!-- Left: Sem LXC Connect -->
        <div class="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div class="flex items-center justify-between border-b border-dark-border pb-4">
            <div class="flex items-center gap-2.5">
              <span class="w-5 h-5 border border-dark-strong bg-dark-card rounded-[2px] flex items-center justify-center text-neutral-500">
                <X class="w-3.5 h-3.5" />
              </span>
              <span class="text-sm font-semibold text-neutral-300">Sem LXC Connect</span>
            </div>
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
              Estado: Bloqueado
            </span>
          </div>

          <div class="space-y-4">
            <!-- Step 1 -->
            <div class="space-y-2">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                1 · Você na rua
              </div>
              <div class="bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3.5">
                <div class="w-9 h-9 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-400 flex-shrink-0">
                  <Laptop class="w-4 h-4" />
                </div>
                <div>
                  <div class="text-sm font-semibold text-ice">Notebook</div>
                  <div class="font-mono text-[11px] text-neutral-500">Conectado no 4G</div>
                </div>
              </div>
            </div>

            <!-- Blocked Connection -->
            <div class="flex flex-col items-center py-1">
              <div class="h-4 border-l border-dashed border-red-900/70"></div>
              <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1B1010] border border-red-900/80 text-red-400 font-mono text-[11px] rounded-[2px]">
                <X class="w-3 h-3" />
                Conexão recusada
              </div>
              <div class="h-4 border-l border-dashed border-red-900/70"></div>
            </div>

            <!-- Step 2 -->
            <div class="space-y-2">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                2 · Sua casa
              </div>
              <div class="bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3.5">
                <div class="w-9 h-9 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-400 flex-shrink-0">
                  <Router class="w-4 h-4" />
                </div>
                <div>
                  <div class="text-sm font-semibold text-ice">Roteador</div>
                  <div class="font-mono text-[11px] text-neutral-500">NAT / Sem IP Público</div>
                </div>
              </div>

              <div class="pl-6">
                <div class="h-3 border-l border-dashed border-dark-strong"></div>
              </div>

              <div class="bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3.5 opacity-60">
                <div class="w-9 h-9 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-500 flex-shrink-0">
                  <Cpu class="w-4 h-4" />
                </div>
                <div>
                  <div class="text-sm font-semibold text-neutral-300">Proxmox VE Casa</div>
                  <div class="font-mono text-[11px] text-neutral-500">Inacessível de fora</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Com LXC Connect -->
        <div class="p-6 sm:p-8 flex flex-col justify-between space-y-6 border-t-2 border-t-brand-500 lg:border-t-2 lg:border-t-brand-500">
          <div class="flex items-center justify-between border-b border-dark-border pb-4 gap-3">
            <div class="flex items-center gap-2.5">
              <span class="w-5 h-5 bg-brand-500 rounded-[2px] flex items-center justify-center text-dark-bg">
                <Check class="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span class="text-sm font-semibold text-ice">Com LXC Connect</span>
            </div>
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-400 border border-brand-500/40 bg-brand-500/5 px-2.5 py-1 rounded-[2px]">
              Zero Port Forwarding
            </span>
          </div>

          <div class="space-y-4">
            <!-- Step 1 -->
            <div class="space-y-2">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                1 · Você na rua
              </div>
              <div class="bg-dark-card border border-dark-border rounded-[2px] p-4 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                  <div class="w-9 h-9 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-300 flex-shrink-0">
                    <Laptop class="w-4 h-4" />
                  </div>
                  <div>
                    <div class="text-sm font-semibold text-ice">Notebook</div>
                    <div class="font-mono text-[11px] text-neutral-500">No 4G ou Wi-Fi</div>
                  </div>
                </div>
                <span class="font-mono text-[11px] text-neutral-300 bg-dark-bg border border-dark-border px-2.5 py-1 rounded-[2px]">
                  meus-arquivos.internal
                </span>
              </div>
            </div>

            <!-- Token Auth Connector -->
            <div class="flex flex-col items-center">
              <div class="h-3 border-l border-dashed border-dark-strong"></div>
              <span class="font-mono text-[11px] text-neutral-400 bg-dark-card border border-dark-border px-3 py-1 rounded-[2px]">
                Token de autorização
              </span>
              <div class="h-3 border-l border-dashed border-dark-strong"></div>
            </div>

            <!-- Step 2 -->
            <div class="space-y-2">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                2 · LXC Connect
              </div>
              <div class="bg-dark-card border border-dark-border rounded-[2px] p-4 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                  <div class="w-9 h-9 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-300 flex-shrink-0">
                    <Cloud class="w-4 h-4" />
                  </div>
                  <div>
                    <div class="text-sm font-semibold text-ice">Validação de Token</div>
                    <div class="font-mono text-[11px] text-neutral-500">Checa suas permissões</div>
                  </div>
                </div>
                <span class="font-mono text-[11px] text-neutral-300 bg-dark-bg border border-dark-border px-2.5 py-1 rounded-[2px]">
                  Token validado
                </span>
              </div>
            </div>

            <!-- Direct P2P Connector -->
            <div class="flex flex-col items-center">
              <div class="h-3 w-[2px] bg-brand-500"></div>
              <span class="inline-flex items-center gap-1.5 bg-brand-500 text-dark-bg font-mono text-[11px] font-bold px-3.5 py-1 rounded-[2px]">
                <Lock class="w-3 h-3" />
                Conexão Direta P2P
              </span>
              <div class="h-3 w-[2px] bg-brand-500"></div>
            </div>

            <!-- Step 3 -->
            <div class="space-y-2">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                3 · Sua casa (Proxmox)
              </div>
              <div class="bg-[#1A120D] border border-brand-500/60 rounded-[2px] p-4 flex items-center gap-3.5">
                <div class="w-9 h-9 bg-brand-500 rounded-[2px] flex items-center justify-center text-dark-bg flex-shrink-0">
                  <Boxes class="w-4 h-4" />
                </div>
                <div>
                  <div class="text-sm font-semibold text-ice">FileGator App</div>
                  <div class="font-mono text-[11px] text-neutral-400">LXC 100</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Footer Technical Callout -->
      <div class="border-l-2 border-brand-500 pl-4 py-0.5 text-xs text-neutral-400">
        <strong class="text-ice font-semibold">Conexão Direta P2P:</strong> os dados trafegam direto, sem passar pela nuvem.
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { X, Check, Laptop, Router, Cpu, Cloud, Lock, Boxes } from 'lucide-vue-next';
</script>
