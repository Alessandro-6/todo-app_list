<script setup lang="ts">
const todoStore = useTodoStore();
</script>

<template>
  <li class="rounded-b-sm px-4.5 py-3">
    <ul class="flex gap-4 text-sm font-semibold text-gray-600">
      <li class="mr-auto text-zinc-400 dark:text-purple-700">5 items left</li>
      <li
        @click="(e: any) => todoStore.setSelected(e.target.innerText)"
        :class="todoStore.selected === 'All' && 'text-blue-500'"
        class="cursor-pointer transition-all dark:hover:text-purple-100"
      >
        All
      </li>
      <li
        @click="(e: any) => todoStore.setSelected(e.target.innerText)"
        :class="todoStore.selected === 'Active' && 'text-blue-500'"
        class="cursor-pointer transition-all dark:hover:text-purple-100"
      >
        Active
      </li>
      <li
        @click="(e: any) => todoStore.setSelected(e.target.innerText)"
        :class="todoStore.selected === 'Completed' && 'text-blue-500'"
        class="mr-auto cursor-pointer transition-all dark:hover:text-purple-100"
      >
        Completed
      </li>
      <li
        class="cursor-pointer text-zinc-400 transition-all hover:text-purple-300 dark:text-purple-700 dark:hover:text-purple-300"
      >
        Clear Completed
      </li>
    </ul>
  </li>
</template>
