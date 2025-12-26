<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import TaskEdit from '@/Components/TaskEdit.vue';
import { Task } from '@/types/task';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';

const props = defineProps<{
    task: Task
}>();

</script>

<template>
    <AuthenticatedLayout>
        <Head title="Edit Task" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <TaskEdit :task="props.task" />
        </div>
    </AuthenticatedLayout>
</template>
