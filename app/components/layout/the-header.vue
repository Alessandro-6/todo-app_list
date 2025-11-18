<script setup lang="ts">
const setColorMode = (newTheme: string) => {
  useColorMode().preference = newTheme;
  console.log(useColorMode().preference);
};
</script>

<template>
  <header class="flex justify-between">
    <h1 class="text-3xl font-bold tracking-[.8rem] text-gray-50">TODO</h1>
    <button
      @click="
        () => setColorMode($colorMode.preference === 'dark' ? 'light' : 'dark')
      "
    >
      <icon-moon
        v-if="$colorMode.preference === 'light'"
        class="text-2xl text-gray-50"
      />
      <icon-sun v-else class="text-2xl text-gray-50" />
    </button>
  </header>
</template>
