<template>
  <UsersTable
    :items="filteredUsers"
    :loading="loading"
    :error="error"
    :search="searchQuery"
    @update:search="searchQuery = $event"
    @row-click="goToDetails"
  />
</template>

<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "../../../store/usersStore";
import UsersTable from "../components/UsersTable.vue";

const router = useRouter();
const userStore = useUserStore();

onMounted(() => {
  userStore.fetchUsers();
});

// Используем только нужные состояния
const filteredUsers = computed(() => userStore.getFilteredUsers);
const loading = computed(() => userStore.loading);
const error = computed(() => userStore.error);
const searchQuery = computed({
  get: () => userStore.searchQuery,
  set: (value) => (userStore.searchQuery = value),
});

// Переход в детали
function goToDetails(user: any) {
  router.push(`/users/details/${user.id}`);
}
</script>
