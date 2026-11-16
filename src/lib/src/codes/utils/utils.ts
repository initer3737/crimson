//@ts-nocheck
import type { t_class_name_param } from "../../types/t_class_name_param/t_class_name_param"
import type { t_convert_to_pure_css_param } from "../../types/t_convert_to_pure_css_param/t_convert_to_pure_css_param"
import type { t_normalize_param } from "../../types/t_normalize_param/t_normalize_param"
import type { t_register_style_param } from "../../types/t_register_style_param/t_register_style_param"
import { ImportantData } from "../important_data/important_data"

    /**
         * @desc ini untuk class utility yang memudahkan developer
         */
class Utils {
    constructor() { 
    }
    /**
         * @desc ini untuk mengambil semua element html dom
         * @return nodelists element 
         */
    static All=<T extends Element=HTMLElement>(el:string):NodeListOf<T>=>{
     return document.querySelectorAll<T>(el)
    }
    /**
         * @desc ini untuk mengambil 1 element html
         * @return single element 
         */
    static $(el:string, cb:null|Function) {
        return typeof cb == 'function' ? cb(el) : document.querySelector(el)
    }

     /**
     * 
     * @param {object}  params
     * @param {string} params.class_name
     * @return {string}
     * @desc it is for trim the whitespace*
     */
      static escape_css_whitespace=({class_name}:t_class_name_param)=>{
        const regex=/\s+/g
        const replace_val=class_name?.replace(regex,"")
        // console.log("replace val "+replace_val)
        return replace_val
    }
    /**
     * {@link https://initer3737.github.io}
     * @param {object}  params
     * @param {string} params.class_name
     * @return {string}
     * @desc it is for escape the dinval 1 and 2 like pt-*34rem* become pt-\\*34rem\\*
     */
     static escape_css=({class_name}:t_class_name_param)=>{
        const regex=/([\*\&\(\)])/g
        const replace_val=class_name?.replace(regex,"\\$1")
        // console.log("replace val "+replace_val)
        return replace_val
    }

    /**
     * @param {Element} el
     * @return {string}
     * @desc get the class attribute as a plain string.
     * @desc SVG elements return an SVGAnimatedString on .className, so reading the
     * attribute is safer and keeps every translator working for svg elements too.
     */
    static getClassName=(el:any):string=>{
        if(!el)return ""
        const attr=typeof el.getAttribute === "function"?el.getAttribute("class"):null
        if(attr !== null && attr !== undefined)return attr
        const className=el.className
        return typeof className === "string"?className:className?.baseVal ?? ""
    }

    /**
     * @param {object}  params
     * @param {string} params.type
     * @return {string}
     * @desc it is for formating data
     */
     static formatData=({type='raw',data})=>{
        const required=['id','raw','class','el']
        const required_value=['#','','.','']
        if(!required.includes(type))throw Error(`param type must have one of this value [${required}]`)
            const forming_to_objects=required.reduce((obj,key,index)=>{
                    obj[key]=required_value[index]
                return obj
            },{})
        const result=forming_to_objects[type]+data

       // console.log("replace val "+result)
       return result
     }
  // ?for convert start
  /**
   * @desc untuk mengkonversi ke syntax css
   * @return pure css 
   * @desc for convert to css syntax
   * @desc jika raw false maka dia adalah class
   * @return pure css 
   *@param {object} obj
   *@param {string} obj.class_name
   *@param {string} obj.prop_val
   *@param {boolean} obj.is_raw 
   *@param {(data:{result:string}=>void)} obj.result
   */
  static convert_to_pure_css({ class_name, prop_val , is_raw=true,result }:t_convert_to_pure_css_param) {
    const is_raw_param=is_raw?"":"."
      , format = `
    ${is_raw_param}${class_name}{
        ${prop_val} 
    }
`
    if(typeof result != "function")throw Error("param result must be a callback")
    return result({result:format})
  }
  // ? end of function
  // ?for convert end
  /**
   * @desc to register it to style tag html and u can apply the style
   * @param {object} obj 
   * @param {string} obj.result to catch properties of css css 
   * @param {function} obj.sisip to perform custom value insertion to our style tag 
   */
  static register_style = ({result,style_id=new ImportantData().attr_html_tag,sisip=null }:t_register_style_param) => {
    const raw_style_tag=Utils.$("#"+style_id)
          if(!raw_style_tag)return
    let style_tag=raw_style_tag.textContent 
    // saya ingin jika sisip itu fungsi maka oke tapi jika null maka oke jangan kirim error warning
    if(typeof sisip === "function" || sisip === null){
      //jika sisip null maka tambahkan stylenya jika fungsi maka ganti kontentnya | berarti operasi str.replace(/\s\S/g,some_value) sedang dijalankan
      sisip===null?raw_style_tag.textContent+=result:raw_style_tag.textContent=sisip({value:raw_style_tag.textContent,style_tag:raw_style_tag.textContent})
    }else{
      throw new Error("sisip argument must be either function or null")
    }
    // Utils.$("#debuger").className+=className
  }

// ?normalize start
 /**
* @desc ini buat normalize classnya
*@param {object} obj 
*@param {string} obj.class_name
*@param {regex} obj.regex_patern
*/
static normalize=({class_name,regex_patern}:t_normalize_param)=>{
    const t =class_name
    if(t != undefined){
       const currentClass=Utils.getClassName(t)
       const classData=currentClass.replace(regex_patern,(match:string)=>{
           const cocok=match.replace(/\s+/g,'')
           return cocok
           })
           // console.log("match "+classData)
           if(typeof t.setAttribute === "function")t.setAttribute("class",classData)
           else t.className=classData
    }
}
// ?normalize end

} // end

export {
  Utils
}