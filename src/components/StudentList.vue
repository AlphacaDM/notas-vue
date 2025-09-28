<template>
  <div>
    <h2>Lista de estudiantes</h2>
    <ul>
      <li v-for="(student, index) in students" :key="index">
        <strong>{{ student.name }}</strong> Promedio: {{ student.avg }}
        <button @click="deleteStudent(index)">🤙Eliminar</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      students: [],
    }
  },
  created() {
    this.loadStudents()
  },
  methods: {
    loadStudents() {
      this.students = JSON.parse(localStorage.getItem('student') || '[]')
    },
    deleteStudent(index) {
      this.students.splice(index, 1)
      localStorage.setItem('student', JSON.stringify(this.students))
    },
  },
}
</script>