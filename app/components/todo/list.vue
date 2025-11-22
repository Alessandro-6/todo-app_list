<script setup lang="ts">
defineProps<{
  todos: {
    name: string;
    active: boolean;
  }[];
}>();
</script>

<template>
  <ul
    class="dark:bg-navy-900 dark:shadow-navy-950 rounded-sm bg-gray-50 shadow-2xl shadow-purple-300"
  >
    <li
      v-for="item in todos"
      class="flex h-14 w-full cursor-pointer items-center border-b border-b-gray-300 px-4 dark:border-b-purple-800"
    >
      <span
        class="inline-block h-5.5 w-5.5 rounded-full border border-purple-300 dark:border-purple-800"
      ></span>
      <span
        v-if="item.active"
        class="text-navy-850 w-full px-4 dark:text-purple-300 dark:placeholder:text-purple-600"
      >
        {{ item.name }}
      </span>
      <span
        v-else
        class="w-full px-4 text-gray-300 line-through dark:text-purple-700 dark:placeholder:text-purple-600"
      >
        {{ item.name }}
      </span>
    </li>
    <todo-footer />
  </ul>
</template>
