<template>
<div id="app">
<Navbar />
<router-view />
</div>
</template>


<script setup>
import Navbar from './components/Navbar.vue'
</script>


<style scoped>
#app {
background-color: #f5f6f7;
min-height: 100vh;
}
</style>