import { createRouter, createWebHashHistory } from 'vue-router'
import StudentForm from './components/StudentForm.vue'
import StudentList from './components/StudentList.vue'

const routes = [
  { path: '/', component: StudentForm },
  { path: '/lista', component: StudentList },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})