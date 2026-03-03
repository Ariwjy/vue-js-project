<template>
  <div
    class="header__signup col-8 col-sm-4 fw-semibold d-flex justify-content-evenly align-items-center text-decoration-none" style="text-align: right">
    <img :src="userData.imageLink" alt="Profile"
        width="36" height="36"
        class="rounded-circle" style="object-fit: cover"/>

    <ul class="navbar-nav">
      <li class="nav-item dropdown">
        <a
          class="nav-link dropdown-toggle"
          href="#"
          role="button"
          data-bs-toggle="dropdown"
        >
        {{ userData.username }}
        </a>
        <ul class="dropdown-menu">
            <router-link to="/user/personal-info" class="dropdown-item">
            My Profile</router-link>
            <router-link to="/user/favorite-recipes" class="dropdown-item">
            Favorited Recipes</router-link>
            <router-link to="/user/user-recipe" class="dropdown-item">
            My Recipes</router-link>
            <li><hr class="dropdown-divider" /></li>
            <li class="dropdown-item" @click="logout">Logout</li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup>
    import { useRouter } from "vue-router";
    import { computed } from "vue";
    import { useStore } from "vuex";
    const router = useRouter()
    const logout = () => {
        store.commit("auth/setUserLogout")
        router.push("/")
    }
    const store = useStore()
    const userData = computed(() => {
        return store.state.auth.userLogin
    })
</script>

