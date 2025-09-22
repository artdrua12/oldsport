<template>
  <svg width="120" height="120">
    <circle
      ref="my-circle"
      class="circle"
      stroke="black"
      stroke-width="10"
      cx="60"
      cy="60"
      r="52"
      fill="transparent"
    ></circle>
  </svg>
</template>

<script setup>
import { useTemplateRef, defineProps, watch } from "vue";
const props = defineProps({
  percent: {
    type: Number,
    required: true,
  },
});
const circle = useTemplateRef("my-circle");
const len = 2 * Math.PI * 52;

function setValue(val) {
  const offset = len - (val / 100) * len;
  circle.value.style.strokeDasharray = `${len} ${len}`;
  circle.value.style.strokeDashoffset = offset;
}
watch(
  () => props.percent,
  (newValue, oldValue) => {
    setValue(newValue);
  }
);
</script>

<style scoped>
.circle {
  transform-origin: center;
  transform: rotate(-90deg);
  transition: storke-dashoffset 1s;
}
</style>