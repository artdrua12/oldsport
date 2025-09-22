<template>
  <div>
    <h1>SecondComponent</h1>
    <span
      >Паралельные запросы, выполняются один раз. Состояние НЕ кешируется.</span
    >
    <ol>
      <li v-show="isLoad"><loader-component /></li>

      <li v-for="(item, index) in data" :key="index">{{ item }}</li>
    </ol>
  </div>
</template>



<script setup>
import { useFetch } from "../composables/useFetch.js";
import { getRandomInt } from "../composables/useRandom.js";
import LoaderComponent from "../components/LoaderComponent.vue";
import { ref, onMounted } from "vue";

const data = ref([]);
const response = ref([]);
const isLoad = ref(true);

async function multiLoad() {
  isLoad.value = true;
  for (let i = 0; i <= 10; i++) {
    response.value.push(
      useFetch(
        `https://jsonplaceholder.typicode.com/comments/${getRandomInt(100)}`
      )
    );
  }

  response.value.push(
    new Promise((resolve, reject) => {
      setTimeout(resolve, 5000, "промис который разрешается через 5сек");
    })
  );

  Promise.all(response.value).then(
    (value) => {
      data.value = value;
      isLoad.value = false;
    },
    (reason) => {
      console.log(reason);
      isLoad.value = false;
    }
  );
}

onMounted(() => {
  multiLoad();
});
</script>

<style scoped>
li {
  text-align: start;
}
</style>
