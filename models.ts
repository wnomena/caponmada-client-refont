export class Parent {
    id:number
    name:string
    description:string
    presentation_image:string
    price : number
    period : string
    constructor(a:number,b:string) {
        this.id = a
        this.name = b
        this.presentation_image = b
        this.description = b
        this.price = a
        this.period = b
    }
}
export class Child {
    id:number
    name:string
    description:string
    presentation_image:string
    price : number
    period : string
    distance : number
    sejour_delay : string
    confort : number
    carte : string
    constructor(a:number,b:string) {
        this.id = a
        this.name = b
        this.presentation_image = b
        this.description = b
        this.price = a
        this.period = b
        this.distance = a
        this.sejour_delay = b
        this.confort = a
        this.carte = b
    }
}
export class Contact_Post {
    name: string
    corps: string
    constructor(b:string) {
        this.name = b
        this.corps = b
    }
}
export class Contact_Post_Response {
    message: string
    code: number
    color : string
    constructor(b:string,a:number) {
        this.message = b
        this.code = a
        this.color = b
    }
}