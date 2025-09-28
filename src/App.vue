<template>
  <header>
    <h1>Registro de Notas</h1>
    <nav>
      <router-link to="/">Formulario</router-link>
      <router-link to="/lista">Lista Estudiantes</router-link>
    </nav>
  </header>
  <main>
    <router-view></router-view>
  </main>
  <footer>
    <p>Desarrollo Web I - 2025</p>
  </footer>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background: #fafafa;
  color: #333;
}
header {
  background: #4caf50;
  color: white;
  padding: 1rem;
  text-align: center;
}
nav a {
  color: white;
  margin: 0 10px;
  text-decoration: none;
}
nav a:hover {
  text-decoration: underline;
}
main {
  padding: 2rem;
  min-height: 70vh;
}
</style>