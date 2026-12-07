//@ts-nocheck
import { CatchData } from "../catch_data/catch_data"
import { CustomElementCreator } from "../custom_element_creator.ts/custom_element_creator"
import { Dictionary } from "../dictionary/dictionary"
import { DomScanner } from "../dom_scanner/dom_scanner"
import { Fiture } from "../fiture/fiture"
import { ImportantData } from "../important_data/important_data"
import { Styles } from "../styles/styles"
import { Utils } from "../utils/utils"

/**
 * @desc it is class that make u can do perform styling html without touching your css file
 * tujuannya untuk menginstall semua part yang dibutuhkan
 */
class CrimsonStyle {
    // ? constructor and properties start
        #dom_scanner=new DomScanner()
        #important_data=new ImportantData()
    // #style_tag_data=Utils.$("#crimsonStyle")
        #generate_styles
        #dinamycClass
        #scanDoms
        #dinamycVal1
        #dinamycVal2
       #predefined37And10VariantsChecker        
        #breakpointClass
        #std_attr_html_tag
        #dict
        #breakpointClassDynamic
        #std_prefix
        #catch_data=new CatchData()
        #catchs=this.#catch_data.generateCatch()
        #fiture =new Fiture()
        #var_style 
        #canvas_attr;
        #custom_element_creator;
    constructor() { // ? use prefix when its<crimsonStyle attr> not there<html tag>
        const styles=new Styles()
        const custom_element=new CustomElementCreator()
        this.#custom_element_creator=custom_element.install.bind(custom_element)
        this.#generate_styles=new Styles().generate_styles.bind(styles)
        this.#dinamycClass =this.#fiture.dinamycClass.bind(this.#fiture)
        this.#var_style =this.#fiture.variableStyle.bind(this.#fiture)
        this.#dinamycVal1 =this.#fiture.dinamycVal1.bind(this.#fiture)
        this.#dinamycVal2 =this.#fiture.dinamycVal2.bind(this.#fiture)
        this.#predefined37And10VariantsChecker =this.#fiture.predefined37And10VariantsChecker.bind(this.#fiture)
        this.#breakpointClass =this.#fiture.breakpointClass.bind(this.#fiture)
        this.#breakpointClassDynamic =this.#fiture.breakpointClassDynamic.bind(this.#fiture)
        this.#scanDoms=this.#dom_scanner.scanDoms.bind(this.#dom_scanner)
        const kamus=new Dictionary().get()
        ,std_attr_html_tag =this.#important_data.attr_html_tag
        this.#canvas_attr =this.#important_data.canvas_attr
        this.#std_attr_html_tag=std_attr_html_tag
        // ,style_tag=Utils.$("#"+std_attr_html_tag)
            this.#dict=kamus
        if (Utils.$("html").hasAttribute(this.#std_attr_html_tag)) {
            this.#std_prefix = ''
        }
        // this.#style_tag_data =style_tag
        this.#catchs=this.#catch_data.generateCatch()
    }

    // ? constructor and properties end
        // #style_tag_data; 
         // ! when attr in tag html exist ? std prefix clear : std prefix not clear dev must use standar prefix like cr_pt_37 
    // todo https://jsdoc.app/tags-param
// ?install start
    /**
         * @desc ini untuk menginstall aplikasi library css kita
         * @return void
         * @desc this is for install our css library
         * @return void
         */
install() {
    this.#generate_styles()
    this.#custom_element_creator()

    const elements = this.#important_data.custom_elements

    Promise.all(
        elements.map(tag => customElements.whenDefined(tag))
    ).then(() => {
type t_scanDoms_param={
    val:HTMLElement,
    idx:number
}
        this.#scanDoms(({val,idx}:t_scanDoms_param)=>{
            const index = idx +1

            try {
                //var canvas
              if (val.tagName.toLowerCase() === this.#important_data.custom_elements_var) {
                 // if (val.hasAttribute(this.#canvas_attr)) {
                      this.#var_style({class_name:val,line_error:index})
             // }
              }
                //dinamyc canvas
                if ( val.tagName.toLowerCase() === this.#important_data.custom_elements_dinamyc_class) {
                   // if (val.hasAttribute(this.#canvas_attr)) {
                    this.#dinamycClass({class_name:val,line_error:index})
                    this.#breakpointClassDynamic({class_name:val,line_error:index})
                    // }
                }
              //dinamyc val2
                this.#dinamycVal2({class_name:val,line_error:index})
              //dinamyc val
                this.#dinamycVal1({class_name:val,line_error:index})
              //breakpoint class like @md:bg-blue-90
                this.#breakpointClass({class_name:val,line_error:index})
                  const not_custom_elements=elements.every(vals=>val.tagName.toLowerCase() !==vals)
                    //console.log("custom elements ",not_custom_elements)
              if(val.className !== undefined && val.className !== ""&& not_custom_elements){
                    if(val.tagName.toLowerCase() === this.#important_data.custom_elements_dinamyc_class)return ;
                //console.log("apaan tuh ",val.tagName)
                    
              //predefined37And10VariantsChecker  error checker
                this.#predefined37And10VariantsChecker({class_name:val,line_error:index})
              }

            } catch (error:Record<string,any>) {
                console.warn(error.message);
                console.error(error);
            }

        },{})

    })
}
// ?install end

}
// end of class

export {
    CrimsonStyle
}