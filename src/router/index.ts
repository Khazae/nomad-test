import { createRouter, createWebHistory } from "vue-router";
import ListUsersView from "../pages/users/views/ListUsersView.vue";
import EditUserView from "../pages/users/views/EditUserView.vue";
import DetailsUserView from "../pages/users/views/DetailsUserView.vue";

const routes = [
  {
    path: "/",
    redirect: "/users",
  },
  {
    path: "/users",
    component: ListUsersView,
  },
  {
    path: "/users/:id",
    component: EditUserView,
    props: true,
  },
  {
    path: "/users/details/:id",
    component: DetailsUserView,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
