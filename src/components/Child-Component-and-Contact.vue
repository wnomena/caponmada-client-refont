<template>
    <section class="row">
        <div v-if="loading" ref="container" class="col-12 container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap">
            <div class="col-12 div-for-look-for-input-at-end d-flex justify-content-end p-2">
                <input type="text" placeholder="key words" class="col-3 search m-1">
            </div>
            <div v-for="element in Childs" :key="element.id" class="col-11 list-of-child-seach-with-query-url-or-input-search m-auto" data-bs-toggle="collapse" :href="'#description-and-images' + element.id" role="button" aria-expanded="false" aria-controls="description-and-images">
                <h2 class="h2-container-for-circuit-name text-center fw-bold">{{ element.name }}</h2>
                <h3 class="h3-containing-period-of-travel-in-month text-center fw-bold">{{ element.period }}</h3>
                <h4 class="h4-container-for-sejours-delay-in-number-of-day-and-night text-center fw-bold">{{ element.sejour_delay.split(" ")[0] + " Days and " + element.sejour_delay.split(" ")[1] + " Nights"}}</h4>
                <h5 class="h2-container-for-circuit-price text-center fw-bold"> {{ element.price }} Euro </h5>

                <div :id="'description-and-images' + element.id" class="col-11 container-to-simplify-collapse-bootstrap collapse m-auto">
                <p style="padding-bottom: 10px;" class="col-11 m-auto text-center">{{ element.description }}</p>
                    <div style="cursor:not-allowed;" class="col-6 m-auto d-flex container-for-presentation-image-and-carte-image flex-nowrap gap-1">
                                <img :src="element.presentation_image" class="two-images-from-server-to-represent-the-cirtcuit-and-travel col-6 border rounded">
                                <img :src="element.carte" class="two-images-from-server-to-represent-the-cirtcuit-and-travel col-6 border rounded"/>
                    </div>
                    <div class="col-6 container-for-to-contain-contact-button-and-all-informations-to-contact-us m-auto">
                            <div class="col-lg-4 col-md-6 col-9 div-like-btn-bihavior-to-display-form-and-contact-us fw-bold m-auto text-center rounded" v-on:click="push_navigation(contact)">Contact Us</div>
                    </div>
                </div>  
            </div>
            <div id="contact" class="col-12 container-to-container-one-form-to-contact-us">
                <h4 class="text-center mt-3 mb-3">For more informations, contact us with contact@caponmada.mg or</h4>
                    <div v-if="For_request_response_as_ref.code >= 0" :style="{color : For_request_response_as_ref.color}" class="col-lg-6 col-md-6 col-10 m-auto text-center fw-bold border rounded align-content-center"> {{ For_request_response_as_ref.message }}</div>
                    <form v-else v-on:submit="Form" class="col-lg-6 col-md-6 col-10  m-auto form-to-send-contact-to-admin-about-circuit-and-travel">
                        <div class="col-lg-10 col-md-10 col-12 m-auto div-to-contain-two-input-for-mail-and-client-name-in-flex-lg-mode d-lg-flex d-md-flex d-block gap-4">
                            <div class="col-lg-6 col-md-6 col-10 form-child-block-display-input-and-label-for-name m-auto">
                                <input placeholder="" id="name" name="name" class="col-12 m-auto" type="text">
                                <label for="name">Enter your name</label>
                            </div>
                            <div class="col-lg-6 col-md-6 col-10 form-child-block-display-input-and-label-for-name  m-auto">
                                <input placeholder="" id="mail" name="mail" class="col-12 m-auto" type="text">
                                <label for="mail">Enter your e-mail</label>
                            </div>
                        </div>
                        <div class="col-10 m-auto div-to-contain-textarea-for-long-text">
                            <textarea style="height: 30vh; border: 3px solid #9B62BF; text-align: center;" name="corps" id="" placeholder="If you want to request information related to a specific circuit, don't forget to specify its name" class="rounded explication-of-client-ask col-12"></textarea>
                        </div>
                        <div class="col-10  btn-div d-flex justify-content-center m-auto">
                            <div style="border-radius: 10px;" class="col-6 border text-center bg-danger text-light">Choose another tour</div>
                            <button type="submit" style="background-color: #9B62BF; border-radius: 10px;" class="col-6 border text-light text-center">Send</button>
                        </div>
                    </form>
            </div>
        </div>
        <div class="col-12 div-for-loading-page-during-fetch-element-and-preloading-images d-flex">
            <img src="../assets/loading/loading.gif" alt="" class="col-lg-6 col-md-8 col-10 m-auto">
        </div>
    </section>
</template>

<script lang="ts" setup>
import { useTemplateRef, ref,type Ref, onMounted } from 'vue';
import { Get_child, LoadImage, push_navigation, Send_Contact } from '../../portable_function';
import { useRoute } from 'vue-router';
import { Child, Contact_Post_Response } from '../../models';
const route = useRoute()
const contact = useTemplateRef("container").value as HTMLElement
const For_request_response_as_ref:Ref<Contact_Post_Response> = ref({message: "", code : -1,color : ""})
const loading = ref(false)
const Form = async (e:Event) => {
    e.preventDefault()
    await Send_Contact(e,(element:Contact_Post_Response) => {
        console.log(element.message)
        For_request_response_as_ref.value = {
            message : element.message,
            code : element.code,
            color : element.color
        }
    } )
}
const id:string = route.params["id"] as string
const Childs:Ref<Child[]> = ref([])
function Assignate_Value(new_value:boolean) {
    console.log(new_value)
    loading.value = new_value
}
onMounted(() => {
    Get_child(id,function (e:Child[]) {
    Childs.value = [...e]
})
    Promise.all([...Childs.value.map((element) =>  LoadImage(element.carte)),...Childs.value.map((element) =>  LoadImage(element.presentation_image))]).then((values) => {
       setTimeout(() => {
            Assignate_Value(values.reduce((value1,value2) => value1 && value2))
       }, 5000);
    })
})



//Mettre en place les resultats du formulaire de contact sur le vue
</script>
<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Indie+Flower&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Island+Moments&family=Itim&family=Karma:wght@300;400;500;600;700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Epunda+Slab:ital,wght@0,300..900;1,300..900&family=Indie+Flower&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Island+Moments&family=Itim&family=Karma:wght@300;400;500;600;700&display=swap');
    .row::-webkit-scrollbar {
        display: none;
    }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .div-for-look-for-input-at-end input {
        border: none;
        border-bottom: 2px solid black;
        font-weight: bold;
        padding-left: 3px;
        outline: none;
        font-family: "Epunda Slab",serif;
    }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .div-for-look-for-input-at-end {
        margin-top: 1vh;
        margin-bottom: 2vh;
    }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .list-of-child-seach-with-query-url-or-input-search {
        font-family: "Roboto",serif;
        cursor: pointer;
        border: 2px solid #9B62BF;
        border-radius: 10px;
    }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .list-of-child-seach-with-query-url-or-input-search .container-to-simplify-collapse-bootstrap {
        margin-top: 20px;
    }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .list-of-child-seach-with-query-url-or-input-search .container-to-simplify-collapse-bootstrap .container-for-to-contain-contact-button-and-all-informations-to-contact-us {
        padding: 20px;   
    }
        .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .list-of-child-seach-with-query-url-or-input-search .container-to-simplify-collapse-bootstrap .container-for-to-contain-contact-button-and-all-informations-to-contact-us .div-like-btn-bihavior-to-display-form-and-contact-us {
            border: 2px solid #9B62BF;
            color: #9B62BF;
        }
        label {
            transform: translateY(-100%);
            font-weight: bold;
            margin-left: 4px;
            transition: 0.2s;
            font-family: "Epunda Slab",serif;
        }
        input {
            border: none;
            border-bottom: 2px solid #9B62BF;
            outline: none;

            font-family: "Roboto",serif;
        }
        input:focus ~ label, input:not(:placeholder-shown) + label {
            transform: translateY(-250%);
            transition: 0.5s;
            font-size: 11px;
        }
    .row .container-to-contain-all-include-list-of-child-and-collase-contact-div-bootstrap .container-to-container-one-form-to-contact-us {
        margin-top: 10px;
        margin-bottom: 10px;
    }
</style>