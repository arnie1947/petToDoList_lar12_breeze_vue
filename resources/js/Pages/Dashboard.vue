<script setup lang="ts">
import TaskList from '@/Components/TaskList.vue';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { PaginatedTasks } from '@/types/task';
import { Head } from '@inertiajs/vue3';

const props = defineProps<{
    tasks: PaginatedTasks
}>();

</script>

<template>
    <Head title="Dashboard" />

    <AuthenticatedLayout>
        <template #header>
            <h2
                class="text-xl font-semibold leading-tight text-gray-800"
            >
                Dashboard
            </h2>
        </template>

        <div class="pb-12 pt-3">
            <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div
                    class="overflow-hidden bg-white shadow-sm sm:rounded-lg mb-3"
                >
                    <div class="p-6 text-gray-900">
                        You're logged in!
                    </div>
                </div>
                <TaskList :tasks="props.tasks" :flash="$page.props.flash" />
            </div>
        </div>
    </AuthenticatedLayout>
</template>
