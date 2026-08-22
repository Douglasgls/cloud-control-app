import { createRouter, createWebHistory } from 'vue-router';
import PublicLayout from '@/layouts/PublicLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import { useAuthStore } from '@/stores/auth';

const routes = [
  {
    path: '/',
    component: PublicLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/pages/HomePage.vue'),
        meta: { title: 'Início' }
      },
      {
        path: 'como-funciona',
        name: 'como-funciona',
        component: () => import('@/pages/HomePage.vue'),
        meta: { title: 'Como Funciona', scrollTo: 'como-funciona' }
      },
      {
        path: 'demonstracao',
        name: 'demonstracao',
        component: () => import('@/pages/HomePage.vue'),
        meta: { title: 'Demonstração', scrollTo: 'demonstracao' }
      },
      {
        path: 'conceitos',
        name: 'conceitos',
        component: () => import('@/pages/HomePage.vue'),
        meta: { title: 'Conceitos', scrollTo: 'conceitos' }
      },
      {
        path: 'downloads',
        name: 'downloads',
        component: () => import('@/pages/DownloadsPage.vue'),
        meta: { title: 'Downloads' }
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('@/pages/LoginPage.vue'),
        meta: { title: 'Entrar', guestOnly: true }
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('@/pages/RegisterPage.vue'),
        meta: { title: 'Criar Conta', guestOnly: true }
      }
    ]
  },
  {
    path: '/environments',
    component: AuthLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'environments',
        component: () => import('@/pages/EnvironmentsPage.vue'),
        meta: { title: 'Meus Ambientes' }
      },
      {
        path: 'new',
        name: 'create-environment',
        component: () => import('@/pages/CreateEnvironmentPage.vue'),
        meta: { title: 'Criar Ambiente' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.meta.scrollTo) {
      return { el: `#${to.meta.scrollTo}`, behavior: 'smooth' };
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }
    return { top: 0 };
  }
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();

  if (to.meta.title) {
    document.title = `${to.meta.title} — Proxmox Cloud`;
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } });
  } else if (to.meta.guestOnly && authStore.isAuthenticated) {
    next({ name: 'environments' });
  } else {
    next();
  }
});

export default router;
