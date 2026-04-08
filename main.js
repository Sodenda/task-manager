<template>
  <section class="card">
    <h2>Flow Summary</h2>
    <div class="stats-grid">
      <div class="stat-box">
        <span class="muted">Total Tasks</span>
        <strong>{{ total }}</strong>
      </div>
      <div class="stat-box">
        <span class="muted">Completed</span>
        <strong>{{ completed }}</strong>
      </div>
      <div class="stat-box">
        <span class="muted">Active</span>
        <strong>{{ active }}</strong>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  total: {
    type: Number,
    required: true,
  },
  completed: {
    type: Number,
    required: true,
  },
  active: {
    type: Number,
    required: true,
  },
})
</script>
