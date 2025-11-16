<template>
  <div class="details-page">
    <div class="card">
      <div class="header">
        <button class="back-btn" @click="router.back()">← Назад</button>
        <h2>Профиль пользователя</h2>
      </div>

      <p v-if="loading" class="loading">Загрузка...</p>
      <p v-if="error" class="error">{{ error }}</p>

      <div v-if="user" class="info">
        <div class="section">
          <h3>Основная информация</h3>
          <p><strong>Имя:</strong> {{ user.name }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Телефон:</strong> {{ user.phone }}</p>
        </div>

        <div class="section">
          <h3>Адрес</h3>
          <p>{{ user.address.city }}, {{ user.address.street }}</p>
          <p>{{ user.address.suite }}</p>
          <p><strong>Индекс:</strong> {{ user.address.zipcode }}</p>
        </div>

        <div class="section">
          <h3>Компания</h3>
          <p>
            <strong>{{ user.company.name }}</strong>
          </p>
          <p>{{ user.company.catchPhrase }}</p>
        </div>

        <div class="section">
          <h3>Прочее</h3>
          <p>
            <strong>Веб-сайт:</strong>
            <a :href="'https://' + user.website" target="_blank">
              {{ user.website }}
            </a>
          </p>
          <p><strong>Ник:</strong> {{ user.username }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "../../../store/usersStore";

const route = useRoute();
const router = useRouter();
const id = Number(route.params.id);

const userStore = useUserStore();

const loading = computed(() => userStore.loading);
const error = computed(() => userStore.error);
const user = computed(() => userStore.userDetails);

onMounted(() => {
  userStore.fetchUserDetails(id);
});
</script>

<style scoped>
.details-page {
  display: flex;
  justify-content: center;
  padding: 30px 16px;
}

.card {
  width: 100%;
  max-width: 550px;
  background: white;
  padding: 26px;
  border-radius: 14px;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.09);
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.header {
  display: flex;
  align-items: center;
  gap: 14px;
}

.back-btn {
  border: none;
  background: #f3f3f3;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}
.back-btn:hover {
  background: #e7e7e7;
}

h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
}

.section {
  margin-bottom: 16px;
}

.section h3 {
  font-size: 17px;
  margin-bottom: 8px;
  color: #4a8dff;
}

.section p {
  margin: 4px 0;
}

.error {
  color: #ff4a4a;
}

.loading {
  opacity: 0.7;
}
</style>
