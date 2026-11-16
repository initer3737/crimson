//@ts-nocheck
import { Utils } from "../utils/utils"
/**
 * @desc it is class to do dom scans
 * tujuannya untuk dom scannings
 */
 class DomScanner {
    /** 
        * @desc ini buat menscan semua element dom yang ada di halaman html kecuali script ,head dan link , 
        *@desc fungsi buat mengolah dynamic value ,dynamic class dan fitur kita kedepannya 
        * @return void
        * @param {object} obj
        * @param {(val:{val:string})=>void} obj.fn
        * @desc it is to scan all dom element of html except script link style tag  
        *@desc function to proccess dynamic value ,dynamic class and for our next fiture 
        * @return void
    */
        scanDoms(fn,{selector=null}) {
                let selects=selector!=null?selector:"*:not(script,link,style,head,html,meta,title,body)"
            const doms = Utils.All(selects)
                doms.forEach((val,idx)=>{
                    //  console.log(val)
                    fn({val,idx:idx})
                //   this.#dinamycVal({class_names:val})
                })
        } //? end of function
 }

 export {
    DomScanner
 }