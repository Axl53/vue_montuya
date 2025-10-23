import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import HabitList from '../components/HabitList.vue';
import HabitForm from '../components/HabitForm.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/habits',
    name: 'HabitList',
    component: HabitList,
  },
  {
    path: '/add-habit',
    name: 'HabitForm',
    component: HabitForm,
  },
];

const router = createRouter({
  // eslint-disable-next-line no-undef
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
