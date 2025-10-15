<template>
<div class="favorites">
<h2>我的收藏</h2>
<div class="course-list">
<CourseCard v-for="c in store.favorites" :key="c.id" :course="c" />
</div>
</div>
</template>


<script setup>
import { useCourseStore } from '../store'
import CourseCard from '../components/CourseCard.vue'
const store = useCourseStore()
</script>