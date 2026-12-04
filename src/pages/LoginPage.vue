<template>
  <div class="py-20 max-w-sm mx-auto px-4">
    <Card class="space-y-6 border-t-2 border-t-brand-500">

      <!-- Header -->
      <div class="text-center space-y-2.5">
        <BrandLogo size="lg" class="mx-auto" />
        <h1 class="text-xl font-bold text-ice tracking-tight">Acesse sua conta</h1>
        <p class="text-xs text-neutral-400 font-sans">
          Entre com suas credenciais do LXC Connect
        </p>
      </div>

      <!-- Alerta de Sessão Expirada -->
      <div v-if="$route.query.session_expired" class="bg-amber-500/10 border border-amber-500/30 rounded-[2px] p-3 text-xs text-amber-300 font-sans">
        Sua sessão expirou. Por favor, entre novamente com seu e-mail e senha.
      </div>

      <!-- Error alert -->
      <div v-if="errorMessage" class="bg-[#1B1010] border border-red-900/80 rounded-[2px] p-3 text-xs text-red-400 font-sans">
        {{ errorMessage }}
      </div>

      <!-- Form -->
      <form class="space-y-4" @submit.prevent="handleLogin">
        <Input
          id="email"
          v-model="form.email"
          label="E-mail"
          type="email"
          placeholder="seu.email@exemplo.com"
          required
        />

        <Input
          id="password"
          v-model="form.password"
          label="Senha"
          type="password"
          placeholder="••••••••"
          required
        />

        <Button
          type="submit"
          variant="primary"
          full-width
          size="lg"
          :loading="loading"
        >
          Entrar
        </Button>
      </form>

      <!-- Footer redirect to register -->
      <div class="text-center text-xs text-neutral-400 font-sans pt-3 border-t border-dark-border">
        Ainda não tem uma conta?
        <router-link to="/register" class="text-brand-400 hover:underline font-semibold ml-1">
          Criar conta
        </router-link>
      </div>

    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import Card from '@/components/ui/Card.vue';
import Input from '@/components/ui/Input.vue';
import Button from '@/components/ui/Button.vue';
import BrandLogo from '@/components/branding/BrandLogo.vue';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const form = ref({
  email: '',
  password: '',
});

const loading = ref(false);
const errorMessage = ref('');

async function handleLogin() {
  errorMessage.value = '';
  loading.value = true;

  try {
    await authStore.login({
      email: form.value.email.trim(),
      password: form.value.password,
    });

    const redirectPath = (route.query.redirect as string) || '/environments';
    router.push(redirectPath);
  } catch (err: any) {
    errorMessage.value = err.message || 'E-mail ou senha incorretos.';
  } finally {
    loading.value = false;
  }
}
</script>
