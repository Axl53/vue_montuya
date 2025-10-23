<template>
  <form @submit.prevent="submitHabit" class="form">
    <div class="input-group">
      <input v-model="habitName" type="text" class="form-control" placeholder="Enter habit name" required />
      <button type="submit" class="btn btn-primary">Add Habit</button>
    </div>
  </form>
</template>

<script>
export default {
  data() {
    return {
      habitName: '',
    };
  },
  methods: {
    submitHabit() {
      if (this.habitName.trim()) {
        this.$emit('addHabit', { name: this.habitName, completed: false });
        this.habitName = '';  // Clear input field after submit
      }
    },
  },
};
</script>

<style scoped>
.form {
  max-width: 500px;
  margin: 0 auto;
}
.input-group {
  margin-bottom: 20px;
}
</style>
