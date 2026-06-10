<template>
    <section class="text-center w-full">
        <generic-color-card :color="'bg-yellow-300'">
            <h2 class="text-4xl md:text-5xl font-bold mb-4 uppercase leading-tight">
                Get things done the <span
                    class="bg-pink-300 text-black px-2 py-1 border-2 border-black inline-block -rotate-2 retro-shadow-sm">retro</span>
                way!
            </h2>
            <p class="text-lg font-bold">A simple, <span
                    class="bg-white text-black px-1 border-2 border-black inline-block">{{ count }}</span> task manager
                to
                keep your life organized.</p>
            <div class="flex flex-cols gap-2 justify-center items-center">
                <button @click="increment" class="py-2 px-4 border rounded-lg hover:border-white mt-3">Increase</button>
                <button @click="decrement" class="py-2 px-4 border rounded-lg hover:border-white mt-3">Decrease</button>
            </div>
        </generic-color-card>

        <!-- FEATURE CARDS: Repetitive structures, perfect target for extracting a <FeatureCard> component -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <feature-list v-for="(item, index) in features" :key="index" :title="item.title"
                :description="item.description" />
        </div>
    </section>
</template>
<script>
import { mapState, mapActions } from 'pinia';
import { useCounterStore } from '@/stores/counter.js';
import FeatureLists from '@/components/FeatureLists.vue';
import GenericColorCard from '@/components/GenericColorCard.vue';
export default {
    name: 'HeroSection',
    components: {
        FeatureLists,
        GenericColorCard
    },
    props: {
        features: {
            type: Array,
            required: true
        }
    },
    computed: {
        ...mapState(useCounterStore, ['count', 'name'])
    },
    methods: {
        ...mapActions(useCounterStore, ['increment', 'decrement'])
    }
}
</script>