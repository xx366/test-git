<template>
  <div class="home">
    <h2>推荐课程</h2>
    <div class="course-list">
      <CourseCard v-for="c in list" :key="c.id" :course="c" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { courses } from '../mock/data'
import CourseCard from '../components/CourseCard.vue'

const list = ref(courses)
</script>

<style scoped>
.home {
  padding: 20px;
}
.course-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
