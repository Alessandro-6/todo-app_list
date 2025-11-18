import { defineStore } from "pinia";

const items = [
  {
    name: "Complete online JavaScript course",
    active: false,
  },
  {
    name: "Jog around the park 3x",
    active: true,
  },
  {
    name: "10 minutes meditation",
    active: true,
  },
  {
    name: "Read for 1 hour",
    active: true,
  },
  {
    name: "Pickup groceries",
    active: true,
  },
  {
    name: "Complete Todo App on Frontend Mentor",
    active: true,
  },
];

export const useTodoStore = defineStore("todoStore", {
  state: () => ({
    todos: items,
  }),
});
