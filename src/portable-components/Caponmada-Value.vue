<template>
    <section class="row">
        <div class="col-12 simple-container-which-contain-some-data-about-value-of-companies">
            <h1 class="text-center">Our Values</h1>
            <div v-for="element in array" :key="element.title" class="col-12 for-loop-to-present-value">
                <h5 class="text-center fw-bold"> {{ element.title }} </h5>
                <p class="text-center text-light fw-bold"> {{ element.content }} </p>

            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
    const array = [
                {title : "Safety First:" ,content : "We prioritize the safety of our travelers at every step of their adventure. Our tours are carefully planned to minimize risks and provide a worry-free experience.",image : "/some-image-inset/vecteezy_cameleon_copy.jpg"},
                {title : "Local Expertise: " ,content : " With years of on-the-ground experience, our team knows Madagascar inside and out. Our local guides are passionate experts who will help you discover hidden treasures and share the island's secrets with you."},
                {title : "Personalized Journeys: " ,content : " Every traveler is unique, and we believe every adventure should be too. We offer tailor-made tours that are adapted to your desires and pace, ensuring a truly unforgettable experience."},
                {title : "Environmental Respect: " ,content : "By choosing our agency, you are opting for responsible tourism. We are committed to protecting the environment and promoting sustainable practices that benefit both nature and local communities."},
                {title : "Safety First:" ,content : "We prioritize the safety of our travelers at every step of their adventure. Our tours are carefully planned to minimize risks and provide a worry-free experience.",image : "/some-image-inset/vecteezy_cameleon_copy.jpg"},
                {title : "Local Expertise: " ,content : " With years of on-the-ground experience, our team knows Madagascar inside and out. Our local guides are passionate experts who will help you discover hidden treasures and share the island's secrets with you."},
                {title : "Personalized Journeys: " ,content : " Every traveler is unique, and we believe every adventure should be too. We offer tailor-made tours that are adapted to your desires and pace, ensuring a truly unforgettable experience."}
    ]
</script>

<style scoped>
.row .simple-container-which-contain-some-data-about-value-of-companies {
    background-color: #9B62BF;

}
.row .simple-container-which-contain-some-data-about-value-of-companies h1 {
    margin-top: 50px;
    margin-bottom: 50px;
    font-weight: bold;
}
.row .simple-container-which-contain-some-data-about-value-of-companies .for-loop-to-present-value {
    margin-top: 10px;
    margin-bottom: 10px;
}
</style>