//@ts-nocheck
import type { t_dinamycVal1_param } from "../../types/t_dinamycVal1_param/t_dinamycVal1_param";
import { CatchData } from "../catch_data/catch_data";
import { Dictionary } from "../dictionary/dictionary";
import { ImportantData } from "../important_data/important_data";
import { MassTranslators } from "../mass_translators/mass_translators";
import { Utils } from "../utils/utils";

/**
 * @desc it is class that specify what fitur of our library like dinval 1 2 and dinamyc class etc
 * tujuannya untuk menyimpan fitur dari library kita
 */
class Fiture {
      #mass_translator
      #catchs
      #dicts
      #important_data=new ImportantData()
      #style_tag;  
      constructor(){
          this.#catchs=new CatchData().generateCatch()
        this.#dicts=new Dictionary().get()
        this.#mass_translator=new MassTranslators()
        this.#style_tag=this.#important_data.attr_html_tag
    }

    /**
     * @desc translate a responsive class such as @md:bg-blue-90 into a media query
     * and register it into our style tag. The class name keeps its breakpoint
     * prefix so the css selector still matches the element class attribute.
     * @param {object} obj
     * @param {HTMLElement} obj.class_name
     * @param {(null|number)} obj.line_error
     * @return void
     */
    breakpointClassDynamic({class_name,line_error=null}) {
        Utils.normalize({regex_patern:/\w+-\*\s*[^*]+\s*\*/g,class_name:class_name})
        Utils.normalize({regex_patern:/\w+-\&\s*[^\&]+\s*\&-\*\s*[^*]+\s*\*/g,class_name:class_name})
        let className = (class_name?.getAttribute(this.#important_data.canvas_attr) ?? "").replace(/\w+-\*\s*[^*]+\s*\*/g,(match:string)=>{
          return match.replace(/\s+/g,"")
        })
        // ? return jika bukan @
        // console.log("console log get classname ",className)
        if(!className)return
        // console.log("console log get classname ",className)
        // console.log("console log get classname2 ",class_name)
        const breakpoints=this.#important_data.breakpoints
        const valid_breakpoints=["xs","sm","md","lg","xl"]
        className.split(/\s+/).filter(Boolean).forEach(token=>{
            const match=token.match(/^@(\w+):(.+)$/)
            if(!match)return
            const [,br,rest]=match
            // console.log("what is br ",br)
            const class_name_token=rest
            // console.log("classname token ",class_name_token)
            if(!valid_breakpoints.includes(br)){
                throw new Error(`breakpoint "${br}" is unknown, available breakpoint are ${valid_breakpoints.join(", ")} ${line_error} element after body tag `)
            }
            // always generate one media query per breakpoint class
            let prop_val=""
            const collect=({result}:{result:string})=>{prop_val+=result}
            this.#mass_translator.Dinval1TranslatorAlgoritm({el:class_name_token,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.Dinval2TranslatorAlgoritm({el:class_name_token,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.PureCssTranslatorAlgoritm({el:class_name_token,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.Val37PredefinedClassByDevTranslatorAlgoritm({el:class_name_token,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.variantsPredefinedClassByDevTranslatorAlgoritm({el:class_name_token,line_error,g2:rest,prop_val_result:collect})
            if(!prop_val.trim()){
                throw new Error(`class "${token}" is not a valid breakpoint utility class ${line_error} element after body tag `)
            }
            // console.log("siapa tokent ",token)
            // console.log("siapa class_name ",class_name)
            const regex_to_extract_classname=/(\w+)-\^\s*[^\^]+\s*\^/g
            const real_classname_iterator=[...className.matchAll(regex_to_extract_classname)]
            let real_Classname=""
            for(const res of real_classname_iterator){
                 real_Classname=res[1]
                // console.log("jakarta panas ",res[1])
            }
            console.log("real classname ",real_classname_iterator)
            const selector=`.${Utils.escape_css({class_name:real_Classname}).replace(/([@:])/g,"\\$1")}`
            // console.log("checking for selector ",selector," provalue ",prop_val)
            const media_rule=breakpoints.data_drawers({br,replace:`${selector}{${prop_val}}`})
            if(this.#catchs.has(media_rule)){
                return
            }
            this.#catchs.add(media_rule)
            console.log("checking for media rule dinamyc class ",class_name)
            console.log("checking for media rule dinamyc ",media_rule)
            Utils.register_style({result:media_rule})
        })
    }
    /**
     * @desc translate a responsive class such as @md:bg-blue-90 into a media query
     * and register it into our style tag. The class name keeps its breakpoint
     * prefix so the css selector still matches the element class attribute.
     * @param {object} obj
     * @param {HTMLElement} obj.class_name
     * @param {(null|number)} obj.line_error
     * @return void
     */
    breakpointClass({class_name,line_error=null}) {
        Utils.normalize({regex_patern:/\w+-\*\s*[^*]+\s*\*/g,class_name:class_name})
        Utils.normalize({regex_patern:/\w+-\&\s*[^\&]+\s*\&-\*\s*[^*]+\s*\*/g,class_name:class_name})
        const className=Utils.getClassName(class_name)
        // console.log("console log get classname ",className)
        if(!className)return
        const breakpoints=this.#important_data.breakpoints
        const valid_breakpoints=["xs","sm","md","lg","xl"]
        className.split(/\s+/).filter(Boolean).forEach(token=>{
            const match=token.match(/^@(\w+):(.+)$/)
            if(!match)return
            const [,br,rest]=match
            // console.log("what is br ",br)
            if(!valid_breakpoints.includes(br)){
                throw new Error(`breakpoint "${br}" is unknown, available breakpoint are ${valid_breakpoints.join(", ")} ${line_error} element after body tag `)
            }
            // always generate one media query per breakpoint class
            let prop_val=""
            const collect=({result}:{result:string})=>{prop_val+=result}
            this.#mass_translator.Dinval1TranslatorAlgoritm({el:class_name,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.Dinval2TranslatorAlgoritm({el:class_name,line_error,g2:rest,prop_val_result:collect})
            // this.#mass_translator.PureCssTranslatorAlgoritm({el:class_name,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.Val37PredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:rest,prop_val_result:collect})
            this.#mass_translator.variantsPredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:rest,prop_val_result:collect})
            if(!prop_val.trim()){
                throw new Error(`class "${token}" is not a valid breakpoint utility class ${line_error} element after body tag `)
            }
            const selector=`.${Utils.escape_css({class_name:token}).replace(/([@:])/g,"\\$1")}`
            // console.log("checking for selector ",selector," provalue ",prop_val)
            const media_rule=breakpoints.data_drawers({br,replace:`${selector}{${prop_val}}`})
            if(this.#catchs.has(media_rule)){
                return
            }
            this.#catchs.add(media_rule)
            console.log("checking for media rule ",media_rule)
            Utils.register_style({result:media_rule})
        })
    }
// ?our fiture start
    /**
         * @desc for dinamyc class 
         * @object obj
         * @param {string} obj.class_name
         * @return void
         */
        // type t_dinamycClass_param={
        //     class_name:string,
        //     line_error:null|number
        // }
        // :t_dinamycClass_param
     dinamycClass({class_name,line_error=null}) {
          //normalize dinval1 
            Utils.normalize({regex_patern:/\w+-\*\s*[^*]+\s*\*/g,class_name:class_name})


       //console.log("checking dincalss ",class_name)
        let classes = (class_name?.getAttribute(this.#important_data.canvas_attr) ?? "").replace(/\w+-\*\s*[^*]+\s*\*/g,(match:string)=>{
          return match.replace(/\s+/g,"")
        })
        
      // console.log("classes ",classes)
        const dicts = this.#dicts
        const style_el=Utils.$("#"+this.#style_tag)
            if(style_el == undefined)return
        const styleTag =style_el.textContent
        //dom akana meremove class yang sama atau duplikat jadi gunakkan attribute saja
        // aproved by admin
        const regexs = /([\w-]+)-[\^]\s*([^\^]+?)\s*[\^]/gi

       const lastDinclassdatas:any[] = []
       const lastDinclassresult:[]|undefined = classes?.match(regexs)
       lastDinclassresult?.forEach((val:string)  => {
         lastDinclassdatas.push(val)
         //console.log(val)
       })
       // console.log("datasadu ",class_name)
       // console.warn("warning!")
       // console.error("error!")
       // ?what happen if lastDinclassdatas is null or [] nothing happened
       const lastDinclassdata = lastDinclassdatas?.slice(-1)[0]
       if(!lastDinclassdata)return
       if(lastDinclassdatas.length >1){
         //console.warn("multiple dynamic class detected, you must use dynamic class only one time in a single element to avoid unexpected behavior, please only use 1 dinamyc class per element")
         throw new Error(`multiple dynamic class detected, you must use dynamic class only one time in a single element to avoid unexpected behavior, please only use 1 dinamyc class per ${this.#important_data.custom_elements_style} element ${class_name.getAttribute(this.#important_data.canvas_attr)} ${line_error} element after body tag`)
         
       }
       // console.log("last dinclass ", lastDinclassdata)
       // ? it generate class then append to style tag like
       // .card{prop:value;}
       // solution 1 : use function to generate it
       // ?solution 2 : use interpolate string
       let prop_val = ''
       let class_name_result = ''



        // ?solution ganti classe classes.matchAll dengan last dynamic class
        for (const result of lastDinclassdata.matchAll(regexs)) {
            // ?translate it to regular css but not in here, it generate when it[dinamyc class] done the translate to regular css or pure css3 must be in the end
            // console.log("result ",result)
            // ?ambil classname
            class_name_result= result[1]
                // console.log(result[2])
                // ?ambil groupname yang ke 2 berisi semua dinval 1&2 pure css prop:val generated classes[10 variant and 37 defined class]
              const  groupnum2 = result[2]
                // console.log(groupnum2)
                // ?dinamic value yang ke 1 tidak mengandung pola \w+-\&[^*]+?\&-\*[^*]\*
                // ?dinamic value yang ke 1 tidak mengandung pola \w+-\&[^*]+?\&-\*[^*]\*
                /**
                 *? maybe you are asking why around the world u are not grouping it and then catch its value rather than do 2 or more regex checking  
                 *?the answer is simple because it is catch both dynamic val 1 wich is like w+-*[^*]* and val 2 like w+-&w+&-*[^*]*
                 *? what is (?:) it is regex non capturing group it is usefull to make |  or expression based on regex patern 
                 */

                //  ? dinamic val1
             this.#mass_translator.Dinval1TranslatorAlgoritm({el:class_name,line_error,g2:groupnum2,prop_val_result:({result}:{result:string})=>{
                   // console.log("MASUK DINVAL1");
                  prop_val+=result
                 // console.log("dinval algo ",result)
             }})
                //? dinamic val 2
             
            this.#mass_translator.Dinval2TranslatorAlgoritm({el:class_name,line_error,g2:groupnum2,prop_val_result:({result}:{result:string})=>{
                    prop_val+=result
                    // console.log("dinval2 nih ",result)
             }})
                //? pure css
                this.#mass_translator.PureCssTranslatorAlgoritm({el:class_name,line_error,g2:groupnum2,prop_val_result:({result}:{result:string})=>{
                    prop_val+=result
                   // console.log("pure css ",prop_val)
             }})
          //console.log("ctho eto g2 ",groupnum2)
                //? 37 defined class by dev
            this.#mass_translator.Val37PredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:groupnum2,prop_val_result:({result}:{result:string})=>{
                    prop_val+=result
                     //console.log("37 by dev ",result)
             }})
            
                    ///10 variants
            this.#mass_translator.variantsPredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:groupnum2,prop_val_result:({result}:{result:string})=>{
                    prop_val+=result
                    // console.log("37 by dev ",result)
             }})
            
              
        
    
    // console.log("propval is ",{prop_val,class_name_result})
        // const validate_from_dicts
        // aproved by admin
        Utils.convert_to_pure_css({class_name:class_name_result,is_raw:false,prop_val:prop_val,result:({result}:{result:string})=>{
            Utils.register_style({result:result})
            // console.log({result})
        }})

    }}
    // ? end of function
    
        /**
         * @typedef {(null|number)} line_error
* @desc ini buat menstranslate dinamyc value menjadi pure class css classsname berdasarkan dynamyluenya dan dicheck di dicts apakah ada nah kurang lebih begitu
* @return {string} classlist each element 
*@param {object} obj 
*@param {line_error} obj.line_error
*@param {string} obj.class_name 
*/
dinamycVal1({class_name,line_error=null}:t_dinamycVal1_param) { 
    //todo lakukan normalisasi terhadap kelass
     // ! jika di class sac vama[ada pt-*5*] tapi ada diclass yang lain ada spasi[ada pt-* 5 *] maka dia tidak valid
     //!jika undefined maka classname attr tidak ditulis maka lakukan pengecekan yang dinormalisasi adalah yang ditulis dan dia bukan undefined 
    //  console.log("apa itu ",classNames)
        Utils.normalize({regex_patern:/\w+-\*\s*[^*]+\s*\*/g,class_name:class_name})
              const class_names=Utils.getClassName(class_name).replace(/@\w+:\S+/g," ").match(/\w+-\*[^*]*\*?/g);
             class_names?.map(class_name=>{

               let prop_val=""
               const escaped_clsnm=Utils.escape_css({class_name:class_name})
               this.#mass_translator.Dinval1TranslatorAlgoritm({el:class_name,line_error,g2:class_name,prop_val_result:({result}:{result:String})=>{
                 prop_val+=result
                 //console.log("dinval 1 ",result)
                 // if(!escaped_clsnm || !result)return
                 //console.log(escaped_clsnm,"resultnya ",result)
                 //return  
                 Utils.convert_to_pure_css({class_name:escaped_clsnm,prop_val:prop_val,is_raw:false,result:({result}:{result:String})=>{
                  // console.log("dinvals ",result)
                   const rawdata=class_name
                    const catchs=this.#catchs
                      if(catchs.has(rawdata))return
                   catchs.add(rawdata)

                   Utils.register_style({result:result})
                 }})
               }})
             }) 
    return 
    //  console.log("valid ",t.className)
    //console.log("why yes ",class_name)
    const catchs=this.#catchs

    // console.log(catchs)        

    const dicts=this.#dicts
    // console.log("who was that ",dicts)
    // console.log("who was that ",t)
  
        // ? to search value in the style tag
    const regex_catch_variable_elem=/\w+-\*\s*[^*]+?\s*\*/g
    // ? to search value in the style tag
    // ! iterator_dinval1_styletag mengandung nested array
    //    ! t could be undefined 
        const cls_name=Utils.getClassName(class_name)
    if(cls_name === undefined)return
    const iterator_dinval1_classname=[...Utils.getClassName(class_name).matchAll(regex_catch_variable_elem)]
// console.log("wujud dinval1 ",iterator_dinval1_classname)
     if(iterator_dinval1_classname.length < 1)return
        //   console.log("awalun ",iterator_dinval1_classname)
   
        //   ?val in the iterator_dinval1 is classname in the element html that is for dinval 1 wichis \w-\*[^*]+\*
    // ?solution 1 aproved! start
    // todo check apakah tidak ada di catchs
    // console.log("waw ",iterator_dinval1_classname)
          
    const is_no_in_caths=iterator_dinval1_classname.filter(val=>!catchs.has(val[0]))
    if(is_no_in_caths?.length >0){
        // todo transalte ke css biasa lalu raw value di add ke catchs
        // ?raw value berupa class dinamic biasa seperti px-*35rem*
        // console.log("caci ",is_no_in_caths)
        is_no_in_caths.forEach(val=>{
            const escaped_clsnm=Utils.escape_css({class_name:val[0]})
                ,rawdata=val[0]
                catchs.add(rawdata)
            const prop_val=rawdata.replace(/([\w-]+)-\*([^*]+)\*/g,(match,g1,g2,_,full)=>{
                    // console.log("what is g1 ",g1)
                    const test1=dicts[g1]?.first
                    if(!test1)throw new Error(g1 +` is not valid sintaks ${line_error} element after body tag`)
                    const prop_vals=`${test1}:${g2};`
                    return prop_vals
                })
            Utils.convert_to_pure_css({class_name:escaped_clsnm,prop_val:prop_val,is_raw:false,result:({result})=>{
                // console.log("dinvals ",result)
                Utils.register_style({result:result})
            }})
            // console.log("oke bisa jadi ",escaped_clsnm)
            //  this.#generate_style({class_name:escaped_clsnm,prop_val:prop_val})
        })
    }
    
}
// ? end of function

        /**
         * @typedef {(null|number)} line_error
* @desc ini buat menstranslate dinamyc value2 menjadi pure class css classsname berdasarkan dynamyc valuenya dan dicheck di dicts apakah ada nah kurang lebih begitu
* @return {string} classlist each element 
*@param {object} obj 
*@param {line_error} obj.line_error
*@param {string} obj.class_name 
*/
  dinamycVal2({class_name,line_error=null}) { 
    //todo lakukan normalisasi terhadap kelass
     // ! jika di class sama[ada pt-*5*] tapi ada diclass yang lain ada spasi[ada pt-* 5 *] maka dia tidak valid
     //!jika undefined maka classname attr tidak ditulis maka lakukan pengecekan yang dinormalisasi adalah yang ditulis dan dia bukan undefined 
    //  console.log("apa itu ",classNames)
        Utils.normalize({regex_patern:/\w+-\&\s*[^\&]+\s*\&-\*\s*[^*]+\s*\*/g,class_name:class_name})
              const class_names=Utils.getClassName(class_name).replace(/@\w+:\S+/g," ").match(/\w+-\&[^\&]+\&?-\*?[^*]+\*?/g);
             class_names?.map(class_name=>{
                 // console.log("dinval2 nih bro ",class_name)
               let prop_val=""
               const escaped_clsnm=Utils.escape_css({class_name:class_name})
               this.#mass_translator.Dinval2TranslatorAlgoritm({el:class_name,line_error,g2:class_name,prop_val_result:({result})=>{
                 prop_val+=result
                 //console.log("dinval 1 ",result)
                 // if(!escaped_clsnm || !result)return
                 //console.log(escaped_clsnm,"resultnya ",result)
                 //return  
                 Utils.convert_to_pure_css({class_name:escaped_clsnm,prop_val:prop_val,is_raw:false,result:({result})=>{
                  // console.log("dinvals ",result)
                   const rawdata=class_name
                    const catchs=this.#catchs
                      if(catchs.has(rawdata))return
                   catchs.add(rawdata)
                        //  console.log("checking ",result)
                   Utils.register_style({result:result})
                 }
               })
            }}) 
        })
    }
    
//}
// ? end of function
/**
* @desc ini buat menstranslate variable value lalu di append ke root untuk bisa digunakan di css biasa dengan format --nama-variable:val; dan bisa digunakkan dengan fungsi var(--nama-variable)
* @return {string} classlist each element 
*@param {object} obj 
*@param {(number||null)} obj.line_error
*@param {string} obj.class_name
*/
variableStyle({class_name,line_error=null}) { 
        // Utils.normalize({regex_patern:/\w+-\*[^*]+\*/g,class_name:class_names})
    const catchs=this.#catchs
    const dicts=this.#dicts
    // console.log("who was that ",dicts)
    // console.log("who was that ",t)
   //const validate_all_syntaxs_is_!valid=[]
//console.log("what is me ",line_error)

        // ? to search value in the style tag
    const regex_catch_variable_elem=/(--[\w-]+:\s*[^;]+;)/g
    // ? to search value in the style tag
    // ! iterator_dinval1_styletag mengandung nested array
    //    ! t could be undefined 
  //    cls_name itu adalah class_name  yang sudah di ekstraksi attribute canvas-attrnya
    const cls_name=class_name?.getAttribute(this.#important_data.canvas_attr)?.trim()
    if(!cls_name || !cls_name.match(regex_catch_variable_elem)){
      throw new Error(`variable style not detected, please make sure to write the variable style in the correct format like --nama-variable:value; ${line_error} element after body tag `)
    }
    if(cls_name == undefined)return
  const iterator_variable=[...cls_name?.matchAll(regex_catch_variable_elem)]

     if(iterator_variable.length < 1)return
        //   console.log("awalun ",iterator_dinval1_classname)
   
        //   ?val in the iterator_dinval1 is classname in the element html that is for dinval 1 wichis \w-\*[^*]+\*
    // ?solution 1 aproved! start
    // todo check apakah tidak ada di catchs
    // console.log("waw ",iterator_dinval1_classname)
     // console.log("is no catch ",cls_name)
      //todo some untuk mengecek 1 nilai dia array adakah yang bernilai true
      if(!/;\s*$/.test(cls_name))throw new Error(`your variable css must containt semicolon ; at the end, please insert semicolon like --var:someval; your variable is ${class_name.getAttribute(this.#important_data.canvas_attr)} ${line_error} element after body tag`)
         //? kalau tidak ada di dalam catch maka masukkan ke dalam catch data  
    const is_no_in_caths=iterator_variable?.filter(val=>!catchs.has(val[0]))
      if(is_no_in_caths?.length > 1)throw new Error(`${this.#important_data.custom_elements_var} element must only contain 1 variable css per element ${class_name.getAttribute(this.#important_data.canvas_attr)} ${line_error} element after body tag`)
    if(is_no_in_caths?.length >0){
        // todo transalte ke css biasa lalu raw value di add ke catchs
        // ?raw value berupa class dinamic biasa seperti px-*35rem*
        // console.log("caci ",is_no_in_caths)
        is_no_in_caths.forEach(val=>{
            // ? this is a css declaration (--var:value;) not a selector, so keep it raw
            const variable_declaration=val[0]
                ,rawdata=val[0]
                catchs.add(rawdata)
                 //console.log("dinvals ",variable_declaration)
                Utils.register_style({result:variable_declaration,sisip:({value,style_tag})=>{
                   // console.log("sisip adalah ",value)
                   // console.log("result adalah ",variable_declaration)
                   const replace_style_tag=style_tag.replace(/\:root\s*?\{([\s\S]*?)\}/gi,(full_match,g1,offset,str)=>{
                      const return_val=`:root{
                        ${g1}
                        ${variable_declaration}
                    }`.trim()
                     //console.log("checking the textContent of styletag... ",return_val)
                      return return_val
                    } );
                     return replace_style_tag
                }})
            //}})
            // console.log("oke bisa jadi ",escaped_clsnm)
            //  this.#generate_style({class_name:escaped_clsnm,prop_val:prop_val})
        })
    }
    
}
// ? end of function
/**
* @desc ini buat error checker apa yang ada didalam style_tag jika developer tidak fokus dalam mengembangkan website
* @return {string} classlist each element 
*@param {object} obj 
*@param {(number||null)} obj.line_error
*@param {string} obj.class_name
*/
predefined37And10VariantsChecker({class_name,line_error=null}) { 
   //todo cari yang ada pola (?:[\w-]+) 
//    console.log("besplatna ",class_name)
    const class_name_attr=Utils.getClassName(class_name)
            this.#mass_translator.Val37PredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:class_name_attr,prop_val_result:({result})=>{
                    //prop_val+=result
                    // console.log("37 by dev ",result)
             }})

            this.#mass_translator.variantsPredefinedClassByDevTranslatorAlgoritm({el:class_name,line_error,g2:class_name_attr,prop_val_result:({result})=>{
                    //prop_val+=result
                    // console.log("10 variants by dev ",result)
             }})
  
}

}

export{Fiture}