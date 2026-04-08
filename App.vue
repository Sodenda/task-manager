<template>
  <div class="grid">
    <div class="stack">
      <TaskForm @add-task="addTask" />

      <TaskStats :total="tasks.length" :completed="completedCount" :active="activeCount" />
    </div>

    <section class="card stack">
      <div>
        <h2>Task Radar</h2>
        <p class="muted">Filter by progress, search by keyword, and keep the list reactive.</p>
      </div>

      <div class="row">
        <input v-model="searchQuery" type="text" placeholder="Search tasks or categories..." />
      </div>

      <div class="filters">
        <button
          v-for="option in filterOptions"
          :key="option"
          :class="['filter-pill', { active: statusFilter === option }]"
          @click="statusFilter = option"
        >
          {{ option }}
        </button>
      </div>

      <div v-if="filteredTasks.length" class="task-list">
        <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @delete-task="deleteTask"
          @toggle-task="toggleTask"
          @toggle-focus="toggleFocusMode"
        />
      </div>

      <div v-else class="empty">
        No tasks match your current filters. That is either glorious or suspicious.
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskItem from '../components/TaskItem.vue'
import TaskStats from '../components/TaskStats.vue'

const savedTasks = JSON.parse(localStorage.getItem('signal-flow-tasks') || '[]')

const tasks = ref(
  savedTasks.map((task) => ({
    ...task,
    focusRunning: false,
    focusRemaining: typeof task.focusRemaining === 'number' ? task.focusRemaining : 1500,
  }))
)

const statusFilter = ref('All')
const searchQuery = ref('')
const filterOptions = ['All', 'Active', 'Completed']
const intervalMap = new Map()

const completedCount = computed(() => tasks.value.filter((task) => task.completed).length)
const activeCount = computed(() => tasks.value.length - completedCount.value)

const filteredTasks = computed(() => {
  return tasks.value.filter((task) => {
    const matchesStatus =
      statusFilter.value === 'All' ||
      (statusFilter.value === 'Active' && !task.completed) ||
      (statusFilter.value === 'Completed' && task.completed)

    const searchTarget = `${task.title} ${task.category} ${task.priority}`.toLowerCase()
    const matchesSearch = searchTarget.includes(searchQuery.value.toLowerCase())

    return matchesStatus && matchesSearch
  })
})

watch(
  tasks,
  (newTasks) => {
    localStorage.setItem('signal-flow-tasks', JSON.stringify(newTasks))
  },
  { deep: true }
)

function addTask(taskData) {
  tasks.value.unshift({
    id: crypto.randomUUID(),
    title: taskData.title,
    priority: taskData.priority,
    category: taskData.category,
    completed: false,
    focusRunning: false,
    focusRemaining: 1500,
  })
}

function deleteTask(taskId) {
  stopTaskTimer(taskId)
  tasks.value = tasks.value.filter((task) => task.id !== taskId)
}

function toggleTask(taskId) {
  const task = tasks.value.find((item) => item.id === taskId)
  if (task) {
    task.completed = !task.completed
  }
}

function toggleFocusMode(taskId) {
  const task = tasks.value.find((item) => item.id === taskId)
  if (!task) return

  if (task.focusRunning) {
    stopTaskTimer(taskId)
    return
  }

  task.focusRunning = true

  const intervalId = setInterval(() => {
    if (task.focusRemaining > 0) {
      task.focusRemaining -= 1
      return
    }

    stopTaskTimer(taskId)
    task.focusRemaining = 1500
    alert(`Focus session finished for: ${task.title}`)
  }, 1000)

  intervalMap.set(taskId, intervalId)
}

function stopTaskTimer(taskId) {
  const task = tasks.value.find((item) => item.id === taskId)
  const intervalId = intervalMap.get(taskId)

  if (intervalId) {
    clearInterval(intervalId)
    intervalMap.delete(taskId)
  }

  if (task) {
    task.focusRunning = false
  }
}

onBeforeUnmount(() => {
  intervalMap.forEach((intervalId) => clearInterval(intervalId))
  intervalMap.clear()
})
</script>
