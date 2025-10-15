<template>
<el-card class="course-card" @click="$router.push(`/detail/${course.id}`)">
<img :src="course.cover" alt="封面" />
<h3>{{ course.title }}</h3>
<p>{{ course.desc }}</p>
<el-button size="small" @click.stop="toggle">{{ isFav ? '取消收藏' : '收藏' }}</el-button>
</el-card>
</template>


<script setup>
import { computed } from 'vue'
import { useCourseStore } from '../store'
const props = defineProps({ course: Object })
const store = useCourseStore()
const isFav = computed(() => store.favorites.some(c => c.id === props.course.id))
const toggle = () => store.toggleFavorite(props.course)
</script>


<style scoped>
.course-card { width: 300px; margin: 10px; cursor: pointer; }
.course-card img { width: 100%; border-radius: 8px; }
</style>