<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import TaskCreate from '@/Components/TaskCreate.vue';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';

</script>

<template>
    <AuthenticatedLayout>
        <Head title="Create New Task" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <TaskCreate />
        </div>
    </AuthenticatedLayout>
</template>
