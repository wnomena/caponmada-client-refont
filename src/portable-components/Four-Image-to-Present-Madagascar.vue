<template>
    <section class="row">
        <div class="col-12 div-for-grid-image-for-represent-some-image d-flex justify-content-center">
            <div class="col-lg-6 col-8 grid-image-there-are-for-image align-self-center">
                <div style="height: 100%;" class="img">
                    <img src="../assets/some-image/IMG_20230923_094118_767.webp" alt="">
                </div>
                <div style="height: 100%"  class="img">
                    <img src="../assets/some-image/IMG_20230923_142926_953.webp" alt="">
                </div>
                <div style="height: 100%;" class="img d-lg-inline d-none">
                    <img src="../assets/some-image/vecteezy_black-lemur.jpg" alt="">
                </div>
                <div style="height: 100%"  class="img d-lg-inline d-none">
                    <img src="../assets/some-image/vecteezy_ring-tailed-.webp" alt="">
                </div>
            </div>
            <RouterLink class="text-decoration-none fw-bold" to="/child/0">See More</RouterLink>
        </div>
    </section>
</template>

<script lang="ts" setup>

</script>

<style scoped>
    .row .div-for-grid-image-for-represent-some-image {
        height: 70vh;
    }
    .row .div-for-grid-image-for-represent-some-image .grid-image-there-are-for-image {
        display: flex;
        height: 50%;
        grid-template-rows: repeat(2,1fr);
        grid-template-columns: repeat(2,1fr);
        gap: 5px;
    }

        .grid-image-there-are-for-image  .img img {
            height: 100%; width: 100%; border-radius: 10px;
        }

</style>