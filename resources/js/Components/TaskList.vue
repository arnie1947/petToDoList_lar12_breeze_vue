<script setup lang="ts">
import { FlashData } from '@/types/flashData';
import type { PaginatedTasks } from '@/types/task';
import { Link, router } from '@inertiajs/vue3';
import { ref } from 'vue';

const props = defineProps<{
    tasks: PaginatedTasks,
    flash: FlashData
}>();

const loading = ref(false);

const destroy = (url: string) => {
    router.delete(url, {
        onStart: () => {
            loading.value = true
        },
        onFinish: () => {
            loading.value = false
        },
    })
}

</script>

<template>
    <div>
        <header class="text-center pb-5 text-2xl text-black font-bold">
            To Do List
        </header>
        <form>
            <div v-if="props.flash.success" class="bg-green-500 text-white p-3 rounded mb-4">
                {{ props.flash.success }}
            </div>
            <div v-if="props.flash.error" class="bg-red-500 text-white p-3 rounded mb-4">
                {{ props.flash.error }}
            </div>
            <Link :href="route('tasks.create')"
                class="w-full bg-indigo-600 text-white font-bold py-2 px-4 mb-2 rounded hover:bg-indigo-700 text-center block">
                Create
            </Link>
            <ul>
                <li v-for="task in props.tasks.data" :key="task.id" class="flex justify-between items-center p-2 border"
                    :class="task.is_completed ? 'text-green-600' : 'text-black'">
                    <Link :href="route('tasks.edit', task.id)" class="block w-full">
                        {{ task.description.length > 50
                            ? task.description.slice(0, 50) + '…'
                            : task.description }}
                    </Link>
                    <button @click="destroy(route('tasks.destroy', task.id))" :disabled="loading" class="items-center px-4 py-2 bg-black rounded-md font-semibold
                        text-xs text-white uppercase tracking-widest hover:bg-red-700 transition
                        ease-in-out duration-150 disabled:bg-gray-400 disabled:text-gray-200">
                        Delete
                    </button>
                </li>
            </ul>
        </form>
        <div className="flex space-x-2 mt-4">
            <div v-if="props.tasks.last_page != 1">
                <Link v-for="(link, i) in props.tasks.links" :key="i" :href="link.url ?? '#'"
                    :class="['px-2 py-1 border', link.active ? 'bg-blue-500 text-white' : '']" v-html="link.label" />
            </div>
        </div>
    </div>
</template>
