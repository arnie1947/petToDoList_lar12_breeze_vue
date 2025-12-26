<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import TaskEdit from '@/Components/TaskEdit.vue';
import { Task } from '@/types/task';

const props = defineProps<{
    task: Task
}>();

</script>

<template>
    <GuestLayout>
        <Head title="Edit Task" />
        <TaskEdit :task="props.task" />
    </GuestLayout>
</template>
