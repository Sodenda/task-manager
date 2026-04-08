<template>
  <section class="card">
    <h2>Add a Task</h2>
    <p class="muted">Capture what needs to happen next, then sort it by pressure and context.</p>

    <form class="stack" @submit.prevent="submitTask">
      <label>
        Task title
        <input v-model.trim="title" type="text" placeholder="Example: Draft capstone README" />
      </label>

      <label>
        Priority
        <select v-model="priority">
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </label>

      <label>
        Category
        <input v-model.trim="category" type="text" placeholder="School, Work, Personal..." />
      </label>

      <button type="submit">Add Task</button>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-task'])

const title = ref('')
const priority = ref('Medium')
const category = ref('General')

function submitTask() {
  if (!title.value || !category.value) return

  emit('add-task', {
    title: title.value,
    priority: priority.value,
    category: category.value,
  })

  title.value = ''
  priority.value = 'Medium'
  category.value = 'General'
}
</script>
