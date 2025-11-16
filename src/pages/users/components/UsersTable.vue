<template>
  <div class="users-page">
    <!-- Поиск -->
    <input
      v-model="localSearch"
      class="search-input"
      type="text"
      placeholder="Поиск по имени или email…"
      @input="onSearch"
    />

    <!-- Ошибка -->
    <p v-if="error" class="error">{{ error }}</p>

    <!-- Лоадер -->
    <p v-if="loading" class="loading">Загрузка...</p>

    <!-- Таблица -->
    <BaseTable v-if="!loading" :columns="columns" :items="items">
      <template #cell-company="{ item }">
        {{ item.company }}
      </template>

      <template #cell-city="{ item }">
        {{ item.city }}
      </template>

      <template #cell-edit="{ item }">
        <button @click="goToDetails(item.id)">Детально</button>
        <button @click="goToEdit(item.id)">Редактировать</button>
      </template>
    </BaseTable>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import BaseTable from "../../../components/base/BaseTable.vue";
import type { UserListItem } from "../../../types/user";
import { useRouter } from "vue-router";

const props = defineProps<{
  items: UserListItem[];
  loading: boolean;
  error: string | null;
  search: string;
}>();

const emit = defineEmits<{
  (e: "update:search", value: string): void;
  (e: "row-click", item: UserListItem): void;
}>();

const router = useRouter();
// Внутреннее поле ввода (чтобы можно было v-model делать)
const localSearch = ref(props.search);

watch(
  () => props.search,
  (value) => {
    localSearch.value = value;
  }
);

function onSearch() {
  emit("update:search", localSearch.value);
}

// Переход в детали
function goToDetails(id: any) {
  router.push(`/users/details/${id}`);
}

// Edit
function goToEdit(id: any) {
  router.push(`/users/${id}`);
}

const columns = [
  { key: "name", label: "Имя" },
  { key: "email", label: "Email" },
  { key: "company", label: "Компания" },
  { key: "city", label: "Город" },
  { key: "edit", label: "" },
];
</script>

<style scoped>
.users-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.search-input {
  width: 100%;
  padding: 10px;
  margin-bottom: 16px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.error {
  color: #ff4a4a;
  margin-bottom: 10px;
}

.loading {
  font-size: 18px;
  opacity: 0.7;
}

/* Кнопки в таблице */
.users-page button {
  padding: 6px 12px;
  margin-right: 6px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* Детали — синий */
.users-page button:first-of-type {
  background-color: #4a8dff;
  color: #fff;
}
.users-page button:first-of-type:hover {
  background-color: #3c7bed;
}

/* Редактировать — оранжевый */
.users-page button:last-of-type {
  background-color: #ffb74a;
  color: #fff;
}
.users-page button:last-of-type:hover {
  background-color: #ffa726;
}

/* Небольшой эффект при нажатии */
.users-page button:active {
  transform: scale(0.97);
}
</style>
