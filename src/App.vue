<script>
import HabitForm from './components/HabitForm.vue';
import HabitList from './components/HabitList.vue';

export default {
  name: 'App',
  components: {
    HabitForm,
    HabitList
  },
  data() {
    return {
      habits: JSON.parse(localStorage.getItem('habits')) || [],
    };
  },
  methods: {
    addHabit(habit) {
      this.habits.push(habit);
      this.updateLocalStorage();
    },
    removeHabit(index) {
      this.habits.splice(index, 1);
      this.updateLocalStorage();
    },
    updateHabit(updatedHabit, index) {
      this.habits.splice(index, 1, updatedHabit);
      this.updateLocalStorage();
    },
    updateLocalStorage() {
      localStorage.setItem('habits', JSON.stringify(this.habits));
    }
  }
};
</script>
