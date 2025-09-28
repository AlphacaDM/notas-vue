<template>
  <div>
    <h2>Registrar Estudiantes</h2>
    <form @submit.prevent="handleSubmit">
      <label>Nombre del estudiante:</label>
      <input type="text" v-model="name" required />

      <label>Nota 1:</label>
      <input type="number" v-model.number="n1" min="0" max="5" step="0.1" required />

      <label>Nota 2:</label>
      <input type="number" v-model.number="n2" min="0" max="5" step="0.1" required />

      <label>Nota 3:</label>
      <input type="number" v-model.number="n3" min="0" max="5" step="0.1" required />

      <button type="submit">Guardar</button>
    </form>
    <p>{{ msg }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      n1: null,
      n2: null,
      n3: null,
      msg: '',
    }
  },
  methods: {
    handleSubmit() {
      if (!this.name || this.n1 == null || this.n2 == null || this.n3 == null) {
        this.msg = '🤘Por favor, complete todos los campos correctamente.'
        return
      }

      const avg = ((this.n1 + this.n2 + this.n3) / 3).toFixed(2)
      const student = { name: this.name, avg }
      const students = JSON.parse(localStorage.getItem('student') || '[]')
      students.push(student)
      localStorage.setItem('student', JSON.stringify(students))

      this.msg = `✅ Estudiante ${this.name} con promedio ${avg} guardado con éxito.`
      this.name = ''
      this.n1 = this.n2 = this.n3 = null
    },
  },
}
</script>