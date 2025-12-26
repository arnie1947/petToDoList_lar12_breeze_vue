<script setup lang="ts">
import { useForm } from '@inertiajs/vue3';
import InputLabel from './InputLabel.vue';
import TextInput from './TextInput.vue';
import InputError from './InputError.vue';
import PrimaryButton from './PrimaryButton.vue';
import { Task } from '@/types/task';

const props = defineProps<{
    task: Task
}>();

const form = useForm({
    description: props.task.description,
    is_completed: props.task.is_completed
});

const submit = () => {
    form.put(route('tasks.update', props.task.id));
};

function handleToggle() {
    form.is_completed = !form.is_completed
}

</script>

<template>
    <div>
        <form @submit.prevent="submit">
            <div>
                <InputLabel for="description" value="Description" />

                <TextInput id="description" type="text" class="mt-1 block w-full" v-model="form.description" required />

                <InputError class="mt-2" :message="form.errors.description" />
            </div>

            <div className='my-2'>
                <span className="text-sm font-medium text-gray-700">Is Completed</span>
                <br />
                <button type="button" @click="handleToggle" :disabled="form.processing"
                    class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                    :class="form.is_completed ? 'bg-green-500' : 'bg-gray-300'">
                    <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                        :class="form.is_completed ? 'translate-x-6' : 'translate-x-1'" />
                </button>
            </div>

            <div className="mt-4 flex items-center justify-end">
                <PrimaryButton class="ms-4" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Update
                </PrimaryButton>
            </div>
        </form>
    </div>
</template>
