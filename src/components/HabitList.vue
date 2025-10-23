<template>
  <div>
    <h2>Your Habits</h2>
    <ul class="list-group">
      <li v-for="(habit, index) in habits" :key="index" class="list-group-item d-flex justify-content-between">
        <span :class="habit.completed ? 'text-success' : 'text-danger'">{{ habit.name }}</span>
        <button @click="toggleCompletion(habit, index)" class="btn btn-sm" :class="habit.completed ? 'btn-success' : 'btn-danger'">
          {{ habit.completed ? 'Completed' : 'Not Completed' }}
        </button>
        <button @click="editHabit(habit, index)" class="btn btn-info btn-sm">Edit</button>
        <button @click="removeHabit(index)" class="btn btn-danger btn-sm">Delete</button>
      </li>
    </ul>
    <router-link to="/add-habit" class="btn btn-primary mt-3">Add New Habit</router-link>
  </div>
</template>

<script>
export default {
  props: ['habits'],
  methods: {
    toggleCompletion(habit, index) {
      const updatedHabit = { ...habit, completed: !habit.completed };
      this.$emit('updateHabit', updatedHabit, index);
    },
    removeHabit(index) {
      this.$emit('removeHabit', index);
    },
    editHabit(habit, index) {
      const updatedName = prompt('Edit habit name', habit.name);
      if (updatedName) {
        const updatedHabit = { ...habit, name: updatedName };
        this.$emit('updateHabit', updatedHabit, index);
      }
    },
  },
};
</script>

<style scoped>
h2 {
  color: #333;
  margin-bottom: 20px;
}
.list-group-item {
  margin-bottom: 10px;
}
</style>
