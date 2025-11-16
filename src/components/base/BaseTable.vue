<template>
  <div class="table-wrapper">
    <table class="base-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">
            {{ col.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="item in items"
          :key="item.id"
          class="table-row"
          @click="$emit('row-click', item)"
        >
          <td v-for="col in columns" :key="col.key">
            <slot :name="'cell-' + col.key" :item="item">
              {{ item[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
interface Column {
  key: string;
  label: string;
}

defineProps<{
  columns: Column[];
  items: any[];
}>();
</script>

<style scoped>
.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}

/* Таблица */
.base-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
  background: #fff;
}

/* Заголовки */
.base-table thead {
  background: #fafafa;
  position: sticky;
  top: 0;
  z-index: 1;
}

.base-table th {
  text-align: left;
  padding: 12px 14px;
  font-size: 14px;
  font-weight: 600;
  color: #444;
  border-bottom: 1px solid #ddd;
  white-space: nowrap;
}

/* Ячейки */
.base-table td {
  padding: 12px 14px;
  font-size: 14px;
  color: #333;
  border-bottom: 1px solid #eee;
}

.base-table tbody tr:nth-child(even) {
  background: #fcfcfc;
}

.table-row:hover {
  background: #f0f7ff !important;
  cursor: pointer;
  transition: background 0.15s ease;
}

@media (max-width: 480px) {
  .base-table {
    min-width: 450px;
  }

  .base-table th,
  .base-table td {
    padding: 10px 8px;
    font-size: 13px;
  }
}
</style>
