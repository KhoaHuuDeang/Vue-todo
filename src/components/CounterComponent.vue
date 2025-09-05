<template>
  <div>
    <p class = 'font-semibold '>Count : {{ count }}</p>
    <p class = 'font-semibold '>double Count : {{ doubleCount }}</p>
    <button @click="plus">+1</button>
    <button @click="minus">-1</button>
  </div>
</template>

<script>
export default {
  name : "CounterComponent",
  data() {
    return {
      count: 0,
    };
  },
  computed: {
    doubleCount() {
      return this.count * 2;
    },
  },
  methods: {
    plus() {
      this.count++;
    },
    minus() {
      this.count--;
    },
  },
  watch: {
    count(newVal, oldVal) {
      console.log(`count changed from ${oldVal} to ${newVal}`);
    },
  },
};
</script>