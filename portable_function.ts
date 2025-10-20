import axios, { AxiosError } from "axios"
import { link } from "./src/link_for_server"
import type { Contact_Post_Response, Parent } from "./models"
import { useRouter } from "vue-router"
import { useImage } from "@vueuse/core"
export function scroll_into_view(element_in_type_query_selector:HTMLElement,count:number) {
    const element_to_view = element_in_type_query_selector?.querySelectorAll(".container-0-for-one-of-these-images")[count]
    element_to_view?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    })
}
export async function Get_parent(callback: Function) {
  await axios.get(`${link}/parents`).then(function(response) {
    callback(response.data.list as Parent[])
  })
}
export async function Get_child(id:number | string,callback: Function) {
  if(id) {
    await axios.get(`${link}/child/${id}`).then(function(element) {
      callback(element.data.list)
    })
  } else {
    await axios.get(`${link}/childs`).then(function(element) {
      callback(element.data.list)
    })
  }
} 
export function push_navigation(el:HTMLElement) {
  const element = el.querySelector("#contact")
  if( element) {
     element.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    })
  }
}
export function navigate_to_child(link:number) {
  console.log(link)
  const router = useRouter()
  router.push(`/child/${link}`)
}

export async function Send_Contact(e:Event,callback:Function) {
  const formData = new FormData(e.target as HTMLFormElement)
  await axios.post<Contact_Post_Response>(`${link}/contact`,formData).then(function(element) {
    callback({
      "message" : element.data.message,
      "code" : element.data.code,
      "color" : "#28a745"
    })
  }).catch(function(element:AxiosError<Contact_Post_Response>) {
    console.log(element)
    callback({
      "message" : element.response?.data.message,
      "code" : element.response?.data.code,
      "color" : "#dc3545"
    })
  })
}
export  function LoadImage(imageLink:string):boolean {
  const result = useImage({src : imageLink}).isLoading
  return result.value
}