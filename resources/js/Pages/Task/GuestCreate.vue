<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import TaskCreate from '@/Components/TaskCreate.vue';

</script>

<template>
    <GuestLayout>
        <Head title="Create New Task" />
        <TaskCreate />
    </GuestLayout>
</template>
