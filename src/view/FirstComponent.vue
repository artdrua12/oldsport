<template>
  <div>
    <h1>FirstComponent</h1>
    <span
      >Загрузка останавливается при переходе на другой роутер и другую вкладку
      браузера, но востанавливается при возвращении. Состояние кешируется</span
    >
    <ol>
      <li v-for="(item, index) in data" :key="index">{{ item }}</li>
      <li><loader-component /></li>
    </ol>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import LoaderComponent from "../components/LoaderComponent.vue";
import { onActivated, onDeactivated } from "vue";

onActivated(() => {
  // вызывается при первоначальном монтировании
  // и каждый раз, когда он повторно вставляется из кэша
  loadID.value = setInterval(load, interval);
});

onDeactivated(() => {
  // вызывается, когда удаляется из DOM в кэш
  // и также при размонтировании
  clearInterval(loadID.value);
});

const data = ref([]);
const interval = 2000;
const loadID = ref(null);

import { useFetch } from "../composables/useFetch.js";
import { getRandomInt } from "../composables/useRandom.js";

async function load() {
  const res = await useFetch(
    `https://jsonplaceholder.typicode.com/comments/${getRandomInt(100)}`
  );
  data.value.push(res?.name || "Error reading data");
}

onMounted(() => {
  // вызывается при покидании роута
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(loadID.value);
    } else {
      loadID.value = setInterval(load, interval);
    }
  });
});
</script>


<style scoped>
li {
  text-align: start;
}
</style>
