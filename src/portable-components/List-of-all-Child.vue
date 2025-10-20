<template>
    <section class="row">
        <div class="col-12 container-for-all-child">
            <p class="title-with-one-specifical-font col-12 text-center fs-4">You can already choose from these routes then contact us</p>
            <div class="col-11 m-auto container-for-search-input d-flex justify-content-end" >
                <input placeholder="Look for" class="look-for-specifical-element-among-child-list col-3" type="text">
            </div>
            <div class="col-12 contain-all-parent-circuits-with-loop-for gap-2 d-flex justify-content-center flex-wrap">
                <div v-for="element in parent" :key="element.id" v-on:click="Router(element.id)" class="col-8 container-for-each-parent-road m-2 p-2 rounded d-flex justify-content-between">
                    <div style="height: 100%;" class="col-3 p-2 one-by-one-element-to-display-parent">
                        <transition  
                            enter-active-class="animated fadeIn"
                            leave-active-class="animated fadeOut"
                            mode="out-in">
                            <img style="height: 98%;" class="col-12 rounded" :src="element.presentation_image" alt=""/>
                        </transition>
                    </div>
                    <div class="some-information col-7">  
                        <h4 class="circuit-name-in-title-format">{{ element.name }}</h4>
                        <p>{{ element.price }} Euro</p>
                        <p class="d-none d-lg-block d-md-block">{{ element.description }}.</p>
                    </div>
                </div>
            </div>
            <div class="col-10 m-auto d-flex justify-content-end">
                <RouterLink class="text-decoration-none fw-bold" to="/child/0">See More</RouterLink>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
    import { onMounted, ref, type Ref } from "vue"
    import { Get_parent, LoadImage } from "../../portable_function"
import {Parent} from "../../models"
import { useRouter } from "vue-router"
    const navigate = useRouter()
    const parent:Ref<Parent[]> = ref([])
    const loading = ref(false)
    function Router(int:number) {
        navigate.push(`/child/${int}`)
    }

function Assignate_Value(new_value:boolean) {
    console.log(new_value)
    loading.value = new_value
}
onMounted(() => {
        Get_parent(function (element:Parent[]) {
            console.log(element)
            parent.value = [...element]
        })

    Promise.all([...parent.value.map((Image1) => LoadImage(Image1.presentation_image as string))]).then((values) => {
       setTimeout(() => {
            Assignate_Value(values.reduce((value1,value2) => value1 && value2))
       }, 5000);
    })
})
    
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Indie+Flower&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Island+Moments&family=Itim&family=Karma:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Indie+Flower&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Island+Moments&family=Karma:wght@300;400;500;600;700&display=swap');
    .row .container-for-all-child .container-for-search-input input {
        border: none;
        border-bottom: 3px solid black;
        background-color: transparent;
        overflow: hidden;
        outline: none;
        font-weight: bold;
        margin-right: 20px;
    }
    .row .container-for-all-child .title-with-one-specifical-font {
        font-family: "Island Moments";
    }
    .row .container-for-all-child .contain-all-parent-circuits-with-loop-for {
        padding: 5px;
        cursor: pointer;
        margin-bottom: 30px;
    }
    .row .container-for-all-child .contain-all-parent-circuits-with-loop-for .container-for-each-parent-road {
        font-family: "Itim",serif;
        border: 2px solid gray;
        height: 17vh !important;
    }
</style>