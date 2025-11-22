<script setup lang="ts">
const todoStore = useTodoStore();
</script>

<template>
  <div
    class="dark:bg-navy-950 root flex h-full min-h-dvh justify-center bg-gray-50 bg-no-repeat object-contain"
  >
    <main class="h-full w-114">
      <layout-the-header class="mt-20 mb-9" />
      <todo-new class="mb-6" />
      <todo-list
        :todos="todoStore.todos"
        v-if="!todoStore.selected || todoStore.selected === 'All'"
      />
      <todo-list
        :todos="todoStore.active"
        v-else-if="todoStore.selected === 'Active'"
      />
      <todo-list :todos="todoStore.completed" v-else />
      <span class="mt-7 block text-center text-zinc-400 dark:text-purple-800">
        Drag and drop to reorder list
      </span>
    </main>
  </div>
</template>

<style scoped>
.root {
  background-image: url(./assets/images/bg-desktop-light.jpg);
}

.dark .root {
  background-image: url(./assets/images/bg-desktop-dark.jpg);
}
</style>
