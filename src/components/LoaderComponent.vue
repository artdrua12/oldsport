<template>
  <div class="loader"></div>
</template>

<script setup>
</script>

<style scoped>
.loader {
  width: 20px;
  height: 20px;
  border: 5px solid rgba(255, 166, 0, 0.568);
  border-radius: 50%;
  border-left-color: orangered;
  animation: loader 1.5s linear infinite;
}
@keyframes loader {
  100% {
    transform: rotate(360deg);
  }
}
</style>