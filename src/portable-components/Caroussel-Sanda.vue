<template>
    <section class="row">
        <div class="col-12 splide-container-for-these-three-images">
            <div class="col-lg-6 col-md-8 col-12 m-auto slide-container-for-scroll-smooth">
                <div v-if="loading" ref="container-to-scroll" class="col-12 container-for-below-div-to-scroll">
                    <div class="col-12 container-for-indexing-data-for-scroll">
                        <div class="col-12 container-0-for-one-of-these-images">
                            <img src="../assets/compressed/manambolo.png" alt="" class="col-lg-8 col-11 container-for-first-images"/>
                        </div>
                        <div class="col-12 container-for-name-some-text">
                            <div class="col-11 m-auto container-h-and-span-for-sanda rounded">
                                <h5 class="text-center">Descending the river</h5>
                                <h1 class="text-center fw-bold">Manambolo</h1>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 container-for-indexing-data-for-scroll">
                        <div class="col-12 container-0-for-one-of-these-images">
                            <img src="../assets/compressed/andasibe.png" alt="" class="col-lg-8 col-11 container-for-first-images"/>
                        </div>
                        <div class="col-12 container-for-name-some-text">
                            <div class="col-11 m-auto container-h-and-span-for-sanda rounded">
                                <h5 class="text-center">Visite the Park</h5>
                                <h1 class="text-center fw-bold">Andasibe</h1>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 container-for-indexing-data-for-scroll">
                        <div class="col-12 container-0-for-one-of-these-images">
                            <img src="../assets/compressed/lavanonoo.png" alt="" class="col-lg-8 col-11 container-for-first-images"/>
                        </div>
                        <div class="col-12 container-for-name-some-text">
                            <div class="col-11 m-auto container-h-and-span-for-sanda rounded">
                                <h5 class="text-center">The southern part</h5>
                                <h1 class="text-center fw-bold">Lavanono</h1>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-12 d-flex justify-content-center gap-2 container-caroussel-container-right-and-left">
                    <div class="d-flex justify-content-end col-4 btn-container-for-last-scroll" ><i class="bi bi-arrow-left-circle-fill fs-2" v-on:click="countmoin"></i></div>
                    <div class="col-4 btn-container-for-last-scroll"><i class="bi bi-arrow-right-circle-fill fs-2" v-on:click="countplus"></i></div>
                </div>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { useTemplateRef, ref, type Ref, onMounted } from 'vue';
import {LoadImage, scroll_into_view} from "../../portable_function"
// Removed dynamic import for image, as images are referenced directly in the template.
const tempalte_ref = useTemplateRef("container-to-scroll")
const count_for_scroll = ref(1)
const ImageListstring:string[] = ["../assets/compressed/manambolo.png","../assets/tcompressed/andasibe.png","../assets/compressed/lavanonoo.png"]
const loading:Ref<boolean> = ref(false)
function countplus() {
    count_for_scroll.value += 1 
    scroll_into_view(tempalte_ref.value as HTMLElement,count_for_scroll.value)
}
function countmoin() {
    count_for_scroll.value -= 1
    scroll_into_view(tempalte_ref.value as HTMLElement,count_for_scroll.value)
    
}
function Assignate_Value(new_value:boolean) {
    console.log(new_value)
    loading.value = new_value
}
onMounted(() => {
    Promise.all([LoadImage(ImageListstring[0] as string),LoadImage(ImageListstring[1] as string),LoadImage(ImageListstring[2] as string)]).then((values) => {
       setTimeout(() => {
            Assignate_Value(values.reduce((value1,value2) => value1 && value2))
       }, 5000);
    })
})
</script>

<style scoped>
    /* splide for scroll-smooth */
    .row .splide-container-for-these-three-images {
        height: 90vh;
        align-content: center;
    }
    .row .splide-container-for-these-three-images .slide-container-for-scroll-smooth {
        height: 55%;
    }
    .row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll  {
            height: 100%;
            display: flex;
            flex-wrap: nowrap;
            overflow-x: scroll;

    }
    .row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll::-webkit-scrollbar {
        display: none;
    }
    .row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll .container-for-indexing-data-for-scroll {
        height: 100%;
        position: relative;
    } 
    .container-0-for-one-of-these-images {
        height: 100%;
        display: flex;
        position: absolute;

    }
    .row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll .container-for-indexing-data-for-scroll .container-0-for-one-of-these-images  img{
        border-radius: 10px;
        height: inherit;
        margin: auto;
        position: relative;
    }
.row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll .container-for-indexing-data-for-scroll .container-for-name-some-text {
    height: inherit;
    position: absolute;
    top: 0;
    left: 0;
    align-content: center;
}
.row .splide-container-for-these-three-images .slide-container-for-scroll-smooth .container-for-below-div-to-scroll .container-for-indexing-data-for-scroll .container-for-name-some-text .container-h-and-span-for-sanda {
    background-color: rgba(155, 98, 191,0.8);
    height: 22%;
}
@media only screen and (max-width: 576px) {
        .row .splide-container-for-these-three-images {
        height: 50vh;
        align-content: center;
    }
}
</style>