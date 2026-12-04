<template>
  <div class="py-20 max-w-sm mx-auto px-4">
    <Card class="space-y-6 border-t-2 border-t-brand-500">

      <!-- Header -->
      <div class="text-center space-y-2.5">
        <BrandLogo size="lg" class="mx-auto" />
        <h1 class="text-xl font-bold text-ice tracking-tight">Criar nova conta</h1>
        <p class="text-xs text-neutral-400 font-sans">
          Crie seu perfil no LXC Connect para registrar ambientes
        </p>
      </div>

      <!-- Success alert -->
      <div v-if="successMessage" class="bg-emerald-500/10 border border-emerald-500/30 rounded-[2px] p-3 text-xs text-emerald-400 font-sans">
        {{ successMessage }}
      </div>

      <!-- Error alert -->
      <div v-if="errorMessage" class="bg-[#1B1010] border border-red-900/80 rounded-[2px] p-3 text-xs text-red-400 font-sans">
        {{ errorMessage }}
      </div>

      <!-- Form -->
      <form class="space-y-4" @submit.prevent="handleRegister">
        <Input
          id="name"
          v-model="form.name"
          label="Nome Completo"
          type="text"
          placeholder="Seu Nome"
          required
        />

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
          placeholder="No mínimo 8 caracteres"
          hint="A senha deve conter no mínimo 8 caracteres"
          required
        />

        <Button
          type="submit"
          variant="primary"
          full-width
          size="lg"
          :loading="loading"
        >
          Criar Conta
        </Button>
      </form>

      <!-- Footer redirect to login -->
      <div class="text-center text-xs text-neutral-400 font-sans pt-3 border-t border-dark-border">
        Já possui uma conta?
        <router-link to="/login" class="text-brand-400 hover:underline font-semibold ml-1">
          Fazer login
        </router-link>
      </div>

    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Card from '@/components/ui/Card.vue';
import Input from '@/components/ui/Input.vue';
import Button from '@/components/ui/Button.vue';
import BrandLogo from '@/components/branding/BrandLogo.vue';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: '',
  email: '',
  password: '',
});

const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

async function handleRegister() {
  errorMessage.value = '';
  successMessage.value = '';

  if (form.value.password.length < 8) {
    errorMessage.value = 'A senha deve possuir pelo menos 8 caracteres.';
    return;
  }

  loading.value = true;

  try {
    await authStore.register({
      name: form.value.name.trim(),
      email: form.value.email.trim(),
      password: form.value.password,
    });

    successMessage.value = 'Cadastro realizado com sucesso! Redirecionando para o login...';
    setTimeout(() => {
      router.push('/login');
    }, 1500);
  } catch (err: any) {
    errorMessage.value = err.message || 'Erro ao realizar cadastro. Tente novamente.';
  } finally {
    loading.value = false;
  }
}
</script>
