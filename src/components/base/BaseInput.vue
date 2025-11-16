<template>
  <div class="input-group">
    <label>{{ label }}</label>
    <input :type="type" v-model="model" />
  </div>
</template>

<script setup lang="ts">
const model = defineModel<string>();
defineProps<{ label: string; type?: string }>();
</script>

<style scoped>
.input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
input {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
</style>
