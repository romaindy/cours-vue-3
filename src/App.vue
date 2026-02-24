<template>
  <ul class="flex gap-8 justify-center items-center py-4">
    <li>
      <router-link to="/">Accueil</router-link>
    </li>
    <li>
      <router-link to="/dashboard">Tableau de bord</router-link>
    </li>
    <li>
      <router-link to="/checkout" class="button">Commander</router-link>
    </li>
  </ul>
  <div class="max-w-4xl mt-12 mx-auto">
    <router-view></router-view>
  </div>
</template>
