<template>
  <div class="edit-page">
    <div class="card">
      <div class="header">
        <button class="back-btn" @click="router.back()">← Назад</button>
        <h2>Редактирование пользователя</h2>
      </div>

      <p v-if="loading" class="loading">Загрузка...</p>

      <p v-if="error" class="error">{{ error }}</p>

      <form v-if="user" @submit.prevent="save" class="form">
        <BaseInput label="Имя" v-model="form.name" />
        <BaseInput label="Email" v-model="form.email" type="email" />
        <BaseInput label="Телефон" v-model="form.phone" />

        <button class="save-btn" :disabled="loading">
          Сохранить изменения
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseInput from "../../../components/base/BaseInput.vue";
import { useUserStore } from "../../../store/usersStore";

const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const id = Number(route.params.id);

const form = ref({
  name: "",
  email: "",
  phone: "",
});

const loading = computed(() => userStore.loading);
const error = computed(() => userStore.error);
const user = computed(() => userStore.userDetails);

onMounted(async () => {
  await userStore.fetchUserDetails(id);

  if (user.value) {
    form.value = {
      name: user.value.name,
      email: user.value.email,
      phone: user.value.phone,
    };
  }
});

async function save() {
  try {
    await userStore.updateUser(id, form.value);
    alert("Удачно сохранено!");
  } catch (e) {
    console.log("Ошибка обновления", e);
  }
}
</script>

<style scoped>
.edit-page {
  display: flex;
  justify-content: center;
  padding: 30px 16px;
}

.card {
  width: 100%;
  max-width: 500px;
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  border: none;
  background: #f5f5f5;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.back-btn:hover {
  background: #e9e9e9;
}

h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.error {
  color: #ff4a4a;
  font-size: 14px;
}

.loading {
  opacity: 0.7;
  font-size: 16px;
}

.save-btn {
  margin-top: 8px;
  padding: 12px 20px;
  background: #4a8dff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  transition: 0.2s;
}

.save-btn:hover {
  background: #3c7bed;
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
