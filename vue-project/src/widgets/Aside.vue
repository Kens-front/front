<template>
    <aside class="aside">
        <div class="logo">
          <span>MentMind</span>

          <div class="info">
              <el-avatar :icon="UserFilled" />

              <span>
                {{ authStore.userData.user?.first_name }}
              </span>
            </div>
        </div>

        <ul>
            <li v-for="value of navigation">
                <RouterLink active-class="active" :to="value.href">{{ value.label }}</RouterLink>
            </li>
            <li>
                <RouterLink @click.prevent="onClick" active-class="active" to="">Выйти</RouterLink>
            </li>
        </ul>
    </aside>
</template>

<script lang="ts" setup>
import { useAuthStore } from '@/features/auth/store';
import { NAVIGATION_LINKS } from '@/features/navigation/constants';
import { UserFilled } from '@element-plus/icons-vue';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const authStore = useAuthStore()
const navigation = computed(() => {
    return NAVIGATION_LINKS.filter(link => {
        const role = authStore.role;
        if (!link.roles.length) {
            return true;
        }

        return role && link.roles.includes(role);
    })
});


async function onClick() {
  try {
    await authStore.logout();
    router.push('/auth')
  } catch {

  }
}

</script>
<style lang="scss" scoped>
.aside {
  grid-area: aside;
  background-color: $primary-background;
  border-right: 1px solid rgba(255, 255, 255, 0.06);

  display: flex;
  flex-direction: column;
  gap: 3.2rem;
}

.aside > div {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

li {
  list-style: none;
}

a {
  display: block;
  padding: 10px 14px;
  border-radius: 10px;
  padding: 1rem 20px;

  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 14px;

  transition: background 0.2s, color 0.2s;
}

a:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}

.active {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-weight: 500;
}

.logo {
  display: grid;
  row-gap: 3rem;
  padding: 2.4rem 2rem;
}

.info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(1rem, max-content));
  align-items: center;
  column-gap: 1rem;
}
</style>

