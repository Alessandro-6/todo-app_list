<script setup lang="ts"></script>

<template>
  <div
    class="dark:bg-navy-900 dark:shadow-navy-900 flex h-12 items-center space-x-2 rounded-sm bg-gray-50 px-4 dark:shadow-2xl"
  >
    <span
      class="inline-block h-5.5 w-5.5 rounded-full border border-purple-300 dark:border-purple-800"
    ></span>
    <input
      type="text"
      name="new"
      id="new"
      placeholder="Create a new todo"
      class="text-navy-850 h-10 w-full px-4 caret-blue-500 outline-0 placeholder:text-gray-600 dark:text-purple-300 dark:placeholder:text-purple-600"
    />
  </div>
</template>
