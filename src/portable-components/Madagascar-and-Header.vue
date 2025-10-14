<template>
    <section class="row">
        <div class="col-12 header-and-madagascar-presentation d-flex justify-content-center">
            <div class="col-lg-8 col-md-10 col-11 container-as-an-header">
                <p class=" title-container fs-lg-2 fs-md-2 fs-4">Caponmada</p>
                <div class="col-4 container-for-some-menu d-flex justify-content-end">
                    <div class="col-6 container-blocked-for-one-menu p-2">
                        <a href="https://client.caponmada.com/login" target="_blank" class="col-12 text-center fw-bold text-decoration-none text-dark"><i class="bi bi-person-circle"></i> <span class="d-lg-inline d-md-inline d-none"> Log In</span></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 container-for-websie-title">
            <h1 class="hoping-welcome-in-website">
                Welcome to Madagascar
            </h1>
        </div>
        <div class="col-12 container-for-madagascar-presentation">
            <div class="col-10 m-auto text-center container-for-p-containing-real-presentation-in-some-sentencies">
                Welcome to Madagascar, the pearl of the Indian Ocean! This unique and mysterious island, located off the southeast coast of Africa, is a true paradise for nature, culture, and adventure lovers. Madagascar is renowned for its exceptional biodiversity. About 90% of its fauna and flora are endemic, meaning they are not found anywhere else on the planet. It is also a land of cultural and historical richness. You will be enchanted by the diversity and depth of local traditions. For lovers of strong emotions and nature, Madagascar offers a multitude of activities:
            <ul>
                <li>“Hiking in the Isalo Massif”: Landscapes that take your breath away between canyons, rocky natural pools, and rock formations.</li>
                <li>“Trekking in the National Park of Andringitra and Marojejy”: An unforgettable experience through varied and preserved biodiversity.</li>
                <li>“Extreme Sports”: Paragliding, rafting, and kitesurfing for the most daring.
                </li>
            </ul>
            
                <p>Madagascar promises you an unforgettable journey, rich in discoveries and emotions. Whether you are looking for relaxation, adventure, or culture, this majestic island will meet all your expectations. Embark with us for a unique experience in Madagascar, where nature and culture meet in perfect harmony</p>   
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>

</script>

<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Karma:wght@300;400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Karma:wght@300;400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Indie+Flower&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Karma:wght@300;400;500;600;700&display=swap');
    /* import end */
    .row .header-and-madagascar-presentation .container-as-an-header {
        margin-top : 20px;
        background-color: #9B62BF;
        display: flex;
        height: 8vh;
        border-radius: 5px;
        padding: 10px;
        justify-content: space-between;

    }
    .row .header-and-madagascar-presentation .container-as-an-header .title-container  {
        font-weight: bold;
        font-family: "Karma",serif;
        align-items: center;
        height: fit-content;
        color: white;
        margin: 0;
    }
    .row .header-and-madagascar-presentation .container-as-an-header .container-for-some-menu .container-blocked-for-one-menu {
        transition: 0.2s;
        font-family: "inter",serif;
    }
    .row .header-and-madagascar-presentation .container-as-an-header .container-for-some-menu .container-blocked-for-one-menu a::after {
        content: "";
        display: block;
        width: 90%;
        height: 3px;
        border: 1px solid black;
        background-color: black;
    }
@keyframes hover_animations {
        0% {
            width: 90%;
            height: 3px;
            border: 1px solid black;
            background-color: black;
        }
        50% {
            width: 0;
            height: 3px;
            border: 1px solid white;
            background-color: white;
        }
        100% {
            width: 90%;
            height: 3px;
            border: 1px solid white;
            background-color: white;
        }
    }

    .row .header-and-madagascar-presentation .container-as-an-header .container-for-some-menu .container-blocked-for-one-menu:hover > a::after {
        animation-name: hover_animations;
        animation-delay: 3ms;
        animation-duration: 1s;
        animation-iteration-count: initial;
        animation-fill-mode:backwards;
    }
/* welcome in madagascar */
    .row .container-for-websie-title {
        height: 50vh;
        align-content: center;
    }
    .row .container-for-websie-title h1 {
        text-align: center ;
        font-family: "indie flower", serif;
        font-weight: bold;

    }
    /* real presentation of madagascar in some sentencies */
    .row .container-for-madagascar-presentation .container-for-p-containing-real-presentation-in-some-sentencies {
        font-family: "indie flower",serif;
    }
</style>
