//@ts-nocheck
import { ImportantData } from "../important_data/important_data"
import { Dictionary } from "../dictionary/dictionary"
import { Utils } from "../utils/utils"
/**
 * @desc it is class that generate 37 predefined class by dev and 10 variants
 * tujuannya untuk inisialisasi 10 variants dan 37 defined by developer
 */
class Styles {
        #dict
        #important_data=new ImportantData()
        #style_tag
        #std_attr_html_tag
        #reset_style
    constructor(){
        this.#dict=new Dictionary().get();
        this.#style_tag=this.#important_data.style_tag
        this.#std_attr_html_tag=this.#important_data.attr_html_tag
        this.#reset_style=this.#important_data.reset_style
    }
// ?create style tag element and generate default style start
    // ! generate style tag apend to head tag
    // ? generate , 0-37 , color 10 -90 variant include text and bg
    /**
         * @desc menggenerate style preset dan beberapa 10 variant dan 37 class
         * @return void
         * @desc generate style preset and some 10 variant dan 37 class
         * @return void
         */
     generate_styles() {
      if (document.getElementById(this.#std_attr_html_tag)) return
        const dictionary_filter_by=({key})=>{
            return Object.entries(this.#dict).filter(val=>val[1][key] === true)
        }
        const defined=dictionary_filter_by({key:"defined"})
        const variants=dictionary_filter_by({key:"variant"})
        // console.log("colons ",promised)
        const style_tag = document.createElement(this.#style_tag)
        style_tag.setAttribute("id",this.#std_attr_html_tag)
        style_tag.textContent += this.#reset_style
        for (let i = 0; i <= 37; i++) {
            for(let j=0;j<defined.length;j++){     
                Utils.convert_to_pure_css({class_name:`${defined[j][0]}-${i}`,is_raw:false,prop_val:`${defined[j][1].first}:${i}px;`,result:(({result})=>{
                    // console.log("was this ",result)
                    style_tag.textContent+=result
                })})
            }

         } 
//[bug] Layout was forced before the page was fully loaded. If stylesheets are not yet loaded this may cause a flash of unstyled content.
         this.#important_data.get_colors().map(val=>{
            const [[g1value,g2rgb]] = Object.entries(val)
                // console.log("variants ",g1value)
                for(let i=0;i<variants.length;i++){
                    const data_variant=variants[i]
                    // console.log(`${data_variant[0]}-${g1value}{${data_variant[1].first}:${g2rgb};}`)
                    Utils.convert_to_pure_css({class_name:`${data_variant[0]}-${g1value}`,is_raw:false,prop_val:`${data_variant[1].first}:${g2rgb};`,result:(({result})=>{
                    // console.log("was this ",result)
                    style_tag.textContent+=result
                })})
                }
         })

        Utils.$("head").appendChild(style_tag)
    }
// ?create style tag element and generate default style end

}

export {
    Styles
}