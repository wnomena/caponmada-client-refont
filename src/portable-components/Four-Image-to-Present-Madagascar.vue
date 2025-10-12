<template>
    <section class="row">
        <div class="col-12 div-for-grid-image-for-represent-some-image d-flex">
            <div v-if="loading" class="col-lg-6 col-8 grid-image-there-are-for-image m-auto align-self-center">   
                <div style="height: 100%;" class="img borrder" >
                    <transition 
                            enter-active-class="animated fadeIn"
                            leave-active-class="animated fadeOut"
                            mode="out-in">
                        <img class="border" src="../assets/some-image/IMG_20230923_094118_767.webp" alt=""/>
                    </transition>
                </div>
                <div style="height: 100%"  class="img">
                    <transition 
                            enter-active-class="animated fadeIn"
                            leave-active-class="animated fadeOut"
                            mode="out-in">
                    <img src="../assets/some-image/IMG_20230923_142926_953.webp" alt=""/>
                    </transition>
                </div>
                <div style="height: 100%;" class="img d-lg-inline d-none">
                    <transition 
                            enter-active-class="animated fadeIn"
                            leave-active-class="animated fadeOut"
                            mode="out-in" >
                        <img src="../assets/some-image/vecteezy_black-lemur.jpg" alt=""/>
                    </transition>
                </div>
                <div style="height: 100%"  class="img d-lg-inline d-none">
                    <transition 
                            enter-active-class="animated fadeIn"
                            leave-active-class="animated fadeOut"
                            mode="out-in">
                        <img src="../assets/some-image/vecteezy_ring-tailed-.webp" alt=""/>
                    </transition>
                </div>
            </div>
            <RouterLink class="text-decoration-none fw-bold" to="/child/0">See More</RouterLink>
        </div>
    </section>
</template>

<script lang="ts" setup>
import {onMounted, ref,type Ref} from "vue"
import { LoadImage } from "../../portable_function";
    const loading:Ref<boolean>  = ref(false)
    const Image1 = [
        "../assets/some-image/IMG_20230923_094118_767.webp",
        "../assets/some-image/IMG_20230923_142926_953.webp",
        "../assets/some-image/vecteezy_black-lemur.jpg",
        "../assets/some-image/vecteezy_ring-tailed-.webp"
    ];
function Assignate_Value(new_value:boolean) {
    console.log(new_value)
    loading.value = new_value
}
onMounted(() => {
    Promise.all([LoadImage(Image1[0] as string),LoadImage(Image1[1] as string),LoadImage(Image1[2] as string),LoadImage(Image1[3] as string)]).then((values) => {
       setTimeout(() => {
            Assignate_Value(values.reduce((value1,value2) => value1 && value2))
       }, 1000);
    })
})
</script>

<style scoped>
    .row .div-for-grid-image-for-represent-some-image {
        height: 70vh;
    }
    .row .div-for-grid-image-for-represent-some-image .grid-image-there-are-for-image {
        display: flex;
        height: 50%;
        gap: 5px;
        justify-content: center;
    }

        .grid-image-there-are-for-image  .img img {
            height: 100%; width: 100%; border-radius: 10px;
        }

</style>