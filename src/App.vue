<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  {
    label: '患者关键节点',
    path: '/template/patient-key-points',
  },
]

const activePath = computed(() => route.path)
</script>

<template>
  <div class="app-page">
    <main class="app-content">
      <RouterView />
    </main>

    <aside class="app-sider">
      <div class="sider-title">组件导航</div>
      <nav class="sider-nav" aria-label="组件导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          class="sider-link"
          :class="{ 'is-active': activePath === item.path }"
          :to="item.path"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
  </div>
</template>
