<template>
  <article class="task-item">
    <div class="task-top">
      <div>
        <div :class="['task-title', { done: task.completed }]">
          {{ task.title }}
        </div>

        <div class="meta">
          <span :class="['badge', task.priority.toLowerCase()]">{{ task.priority }} Priority</span>
          <span class="badge">{{ task.category }}</span>
          <span class="badge">{{ task.completed ? 'Completed' : 'Active' }}</span>
        </div>
      </div>

      <button class="secondary" @click="$emit('delete-task', task.id)">Delete</button>
    </div>

    <div class="row center">
      <button @click="$emit('toggle-task', task.id)">
        {{ task.completed ? 'Mark Active' : 'Mark Complete' }}
      </button>

      <button class="secondary" @click="$emit('toggle-focus', task.id)">
        {{ task.focusRunning ? 'Stop Focus Mode' : 'Start Focus Mode' }}
      </button>

      <span class="timer">{{ focusLabel }}</span>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
})

defineEmits(['delete-task', 'toggle-task', 'toggle-focus'])

const focusLabel = computed(() => {
  const remaining = props.task.focusRemaining ?? 1500
  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const paddedSeconds = String(seconds).padStart(2, '0')

  if (!props.task.focusRunning && remaining === 1500) {
    return 'Focus Mode: 25:00'
  }

  return `Focus Mode: ${minutes}:${paddedSeconds}`
})
</script>
