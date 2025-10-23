<template>
  <div class="home-container">
    <h1>Welcome to the Habit Tracker!</h1>
    <p>Track and stay consistent with your habits.</p>
    <router-link to="/habits" class="btn btn-primary">View Habits</router-link>
  </div>
</template>

<script>
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Home',
};
</script>

<style scoped>
.home-container {
  text-align: center;
  margin-top: 50px;
}
h1 {
  font-size: 2.5rem;
  color: #2d87f0;
  margin-bottom: 20px;
}
p {
  font-size: 1.25rem;
  color: #555;
}
</style>
