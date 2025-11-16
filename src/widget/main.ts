import { createApp } from "vue";

import { createPinia } from "pinia";
import ListUsersView from "../pages/users/views/ListUsersView.vue";

export const UsersWidget = {
  init(containerSelector: string) {
    const container = document.querySelector(containerSelector);

    if (!container) {
      console.error(`Container "${containerSelector}" not found`);
      return;
    }

    const app = createApp(ListUsersView);
    app.use(createPinia());
    app.mount(container);
  },
};

// Для возможности доступа из window
(window as any).UsersWidget = UsersWidget;
