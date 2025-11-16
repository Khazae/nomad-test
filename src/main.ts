import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "./router";
import "./style.css";
import App from "./App.vue";

const app = createApp(App);

// создаём экземпляр Pinia
const pinia = createPinia();

// подключаем плагины
app.use(pinia);
app.use(router);

// монтируем приложение
app.mount("#app");
