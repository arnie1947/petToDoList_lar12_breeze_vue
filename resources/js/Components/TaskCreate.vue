<script setup lang="ts">
import { useForm } from '@inertiajs/vue3';
import InputLabel from './InputLabel.vue';
import TextInput from './TextInput.vue';
import InputError from './InputError.vue';
import PrimaryButton from './PrimaryButton.vue';

const form = useForm({
    description: '',
});

const submit = () => {
    form.post(route('tasks.store'));
};

</script>

<template>
    <div>
        <form @submit.prevent="submit">
            <div>
                <InputLabel for="description" value="Description" />

                <TextInput id="description" type="text" class="mt-1 block w-full" v-model="form.description" required
                    autofocus />

                <InputError class="mt-2" :message="form.errors.description" />
            </div>

            <div className="mt-4 flex items-center justify-end">
                <PrimaryButton class="ms-4" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Create
                </PrimaryButton>
            </div>
        </form>
    </div>
</template>
