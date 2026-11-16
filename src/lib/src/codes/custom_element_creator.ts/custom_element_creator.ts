//@ts-nocheck
import { ImportantData } from "../important_data/important_data"
/**
     * @desc class that containt converter translation algoritm
    */   
    class CustomElementCreator{
        #important_data=new ImportantData()
        constructor(){

        }

        #generate_custom_elements(){
                //js-canvas style-canvas
            const datas=[...this.#important_data.custom_elements]
            datas.map(val=>{
                this.#create_custom_el({Custom_el_name:val})
            })
        }

        #create_custom_el({Custom_el_name}:t_create_custom_el_param){
            //check for available custom name if not available then create it
            if (!customElements.get(Custom_el_name)) {
            customElements.define(Custom_el_name, class extends HTMLElement {
                canvas_attr:string
                constructor() {
                    super();
                    const important=new ImportantData()
                    this.canvas_attr=important.canvas_attr
                   // const shadow = this.attachShadow({ mode: 'open' });
                     //   shadow.innerHTML=""
                       // const style = document.createElement("style");
                         // style.textContent = document.getElementById("crimsonStyle").textContent;
                          //shadow.appendChild(style);
                        const el=this
                            el.classList.add("d-*none*")    
                            if(!el.hasAttribute(this.canvas_attr)){
                                throw new Error(`custom element <${Custom_el_name}> must have attribute ${this.canvas_attr} to work properly`)
                                // throw Error(`custom element <${Custom_el_name}> must have attribute ${this.canvas_attr} to work properly`)  
                            }
                    // console.log("custom element created")
                }
                connectedCallback() {
                    // console.log("custom element connected")
                }
                disconnectedCallback() {
                    // console.log("custom element disconnected")
                }
                attributeChangedCallback(name:string, oldValue:string, newValue:string) {
                    // console.log(`custom element attribute changed: ${name} from ${oldValue} to ${newValue}`);
                }
                static get observedAttributes() {
                    return [new ImportantData().canvas_attr,"class"];
                }
        })
            }
    }
        install(){
            // const obj=new CustomElementCreator()
                this.#generate_custom_elements()
        }
    }

    export{CustomElementCreator}