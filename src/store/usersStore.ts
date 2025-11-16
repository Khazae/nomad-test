import { defineStore } from "pinia";
import UserService from "../services/usersSerivce";
import type { UserListItem, UserDetails, User } from "../types/user";

const api = new UserService();

export const useUserStore = defineStore("userStore", {
  state: () => ({
    users: [] as UserListItem[],
    filteredUsers: [] as UserListItem[],
    userDetails: null as UserDetails | null,

    loading: false,
    error: null as string | null,

    searchQuery: "",
  }),

  getters: {
    // Фильтрация по имени или email
    getFilteredUsers(state): UserListItem[] {
      if (!state.searchQuery) return state.users;

      const q = state.searchQuery.toLowerCase();

      return state.users.filter(
        (u) =>
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    },
  },

  actions: {
    // Загрузка списка пользователей
    async fetchUsers() {
      this.loading = true;
      this.error = null;

      try {
        const data = await api.getAllUsers();
        this.users = data;
      } catch (err: any) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },

    // Загрузка деталей
    async fetchUserDetails(id: number) {
      this.loading = true;
      this.error = null;

      try {
        const data = await api.getUser(id);
        this.userDetails = data;
      } catch (err: any) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },

    // Локальное обновление данных (после PUT)
    updateLocalUser(data: Partial<User>) {
      if (!data.id) return;

      // Обновляем пользователя в списке
      this.users = this.users.map((user) => {
        if (user.id !== data.id) return user;

        return {
          ...user,
          name: data.name ?? user.name,
          email: data.email ?? user.email,
        };
      });

      // Обновляем открытые детали пользователя
      const isCurrentUser = this.userDetails?.id === data.id;

      if (isCurrentUser && this.userDetails) {
        this.userDetails = {
          ...this.userDetails,
          name: data.name ?? this.userDetails.name,
          email: data.email ?? this.userDetails.email,
          phone: data.phone ?? this.userDetails.phone,
        };
      }
    },

    // PUT запрос + локальное обновление
    async updateUser(id: number, updatedData: Partial<User>) {
      this.loading = true;
      this.error = null;

      try {
        const result = await api.updateUser(id, updatedData);

        // локально меняем данные
        this.updateLocalUser(result);

        return result;
      } catch (err: any) {
        this.error = err.message;
        throw err;
      } finally {
        this.loading = false;
      }
    },
  },
});
