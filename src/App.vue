<script setup>
import { RouterView } from "vue-router";
</script>

<template>
  <div class="app">
    <nav>
      <RouterLink to="/">FirstComponent</RouterLink>
      <RouterLink to="/second">SecondComponent</RouterLink>
    </nav>

    <router-view v-slot="{ Component }">
      <keep-alive exclude="SecondComponent">
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
}
nav {
  display: flex;
  gap: 20px;
  margin: auto;
}
</style>
