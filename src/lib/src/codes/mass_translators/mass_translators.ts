//@ts-nocheck
import { Dictionary } from "../dictionary/dictionary";
import { ImportantData } from "../important_data/important_data";
import { Utils } from "../utils/utils";

/**
 * @desc remove breakpoint classes from a group value before it is translated.
 * a breakpoint class such as @md:bg-blue-90 is handled by Fiture.breakpointClass
 * and must not be translated into a normal (non media query) class.
 */
const stripBreakpointClasses=(value:string):string=>{
    return typeof value === "string" ? value.replace(/@\w+:\S+/g," ").trim() : ""
}

  /**
     * @desc class that containt converter translation algoritm
    */   
class MassTranslators{
      #dictionary=new Dictionary()
      #important_data      
    //   #dicts 
      #dicts: Record<string, { first?: string; [key: string]: any }> = {};
      #style_tags
    constructor(){
        this.#dicts=this.#dictionary.get()
        this.#important_data=new ImportantData()
        this.#style_tags=this.#important_data.style_tag
    }
    /**
     * @desc translate dinval1 algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     Dinval1TranslatorAlgoritm=({g2:raw_g2,el=null,line_error,prop_val_result}:t_Dinval1TranslatorAlgoritm_param)=>{
        const g2=stripBreakpointClasses(raw_g2)
        let prop_val=""
              const regex_4_false=/^\w+-\*\s*[^*]+\s*\*?$/
              const datas=g2.split(/\s+/)//.match(regex_4_false)

                //console.log("valnya ",datas)
                //untuk validasi error ketika tidak ditutup dengan asterrix *
              datas?.map(val=>{
                if(!regex_4_false.test(val))return
                  //iconsole.log("what is val ",val)
                   // if(g2
                   // if(val === 'clip')return
                 //console.log("valvalval ",val)
                    const get_el=()=>{
                        if(el && typeof el == 'object' && 'getAttribute' in el){
                            const value=typeof el?.getAttribute === "function"? el.getAttribute(this.#important_data.canvas_attr) || el: el
                        }
                    }
                    const attrValue =get_el() 
                 if(!val.endsWith("*"))throw new Error(`your dinval1 must containt asterix * at the end please insert asterix like bg-*blue* your dinval1 is ${attrValue} ${line_error} element after body tag `)
              })
             
       const validate_regex_dinval1=/([\w]+)-\*\s*([^*]+)\s*\*/g
        let dinamicVal = g2.split(/\s+/)//.matchAll(validate_regex_dinval1)]
    for (const result of dinamicVal) {
        // console.log("result all dynamic val ",result[0])
        // ?check for 2 dinamic | insert dinamicval
           // console.log("before regexed ",result)
          if(!/^\w+-\*\s*[^*]+\s*\*$/.test(result))continue
         // console.log("result ",result)
          const resultat = [...result.matchAll(validate_regex_dinval1)][0]
        if(resultat.length === 0) continue
            //console.log(resultat)
       //return
           // console.log("eskul ",resultat)
      

      // if(!val.endsWith(";"))      return
        // ? dinamic val 1
        //const resultat = resultat        
        //for (const resultat of dinamicval1) {
            // console.log("interest",resultat[0])/
            const validatedata = this.#dicts[resultat[1]]?.first
            if (validatedata !== undefined) { // fill it
                prop_val += `${validatedata}:${resultat[2].trim()
                    };`
                // console.log("resultatsya ",resultat)
            }else{
              
              throw new Error(resultat[1]+` is not valid sintaks ${line_error} element after body tag `,el)
            }
        //}
        // return {prop_val}
    }
            prop_val_result({result:prop_val})
            // console.log("sparta ",prop_val)
    }

    /**
     * @desc translate dinval2 algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     Dinval2TranslatorAlgoritm=({g2:raw_g2,el=null,line_error,prop_val_result}:t_Dinval2TranslatorAlgoritm_param)=>{
        const g2=stripBreakpointClasses(raw_g2)
        let prop_val="";
        type t_Error_display_param={
            el:HTMLElement,
            line_error:number,
            resultat:string,
            message:null|string
        }
          const Error_display=({el,line_error,resultat,message=null}:t_Error_display_param)=>{
                    const attrValue = typeof el?.getAttribute === "function"? el.getAttribute(this.#important_data.canvas_attr) || el: el
                      throw new Error(`${resultat[message===null?1:0]} is not valid sintaks ${message??"please write correct format like m-&top&-*4rem*"}  ${attrValue} ${line_error} element after body tag `)
          }
        const dinamicval2 = g2.matchAll(/([\w]+?)-\&\s*([\w]+)\s*\&?-\*?\s*([^*]+)\s*\*?/g)
                for (const resultat of dinamicval2) {
                    //console.log("case ",resultat)
                    //const data=\w+-&\w+&?-*?\S*?  
                    //pesan jika tidak ditutup & maka pleease closed g0 with & like format  m-&top&
                      if(!/([\w]+?)-\&\s*([\w]+)\s*\&-\*?\s*([^*]+)\s*\*?/g.test(resultat[0]))Error_display({el,line_error,resultat,message:`please closed ${resultat[0]} with & like format  m-&top&`})
                    //pesan jika ada & sebagai penutup tetapi tidak diawali dengan  * maka pleea[se add g0 with * like format  m-&top&-*
                      //console.log("where ",resultat[0])
                      if(!/([\w]+?)-\&\s*([\w]+)\s*\&-\*\s*([^*]+)\s*\*?/g.test(resultat[0]))Error_display({el,line_error,resultat,message:`please add ${resultat[0]} with * like format  m-&top&-*`})
                    //pesan jika ada * sebagai pembuka tetapi tidak diakhiri dengan  * maka pleease closed g0 with * like format  m-&top&-*45rem*
                      if(!/([\w]+?)-\&\s*([\w]+)\s*\&-\*\s*([^*]+)\s*\*/g.test(resultat[0]))Error_display({el,line_error,resultat,message:`please closed ${resultat[0]} with * like format  m-&top&-*45rem*`})

                    // console.log("interest",resultat[0])
                 // return
                    const validatedata = this.#dicts[resultat[1]]?.first
                    if (validatedata != undefined) { // fill it
                        prop_val += `${validatedata}-${resultat[2]
                            }:${resultat[3]
                            };`
                        // console.log(validatedata)
                    }else{
                        Error_display({el,line_error,resultat})
                  }
                    // console.log(resultat)
                }
        // return {prop_val}
    
            prop_val_result({result:prop_val})
            // console.log("sparta ",prop_val)
    }

    /**
     * @desc translate pure css algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     PureCssTranslatorAlgoritm=({g2:raw_g2,el=null,line_error,prop_val_result}:t_PureCssTranslatorAlgoritm_param)=>{
        const g2=stripBreakpointClasses(raw_g2)
        let prop_val="";
          //? regexnya ada dua karena ada 2 versi penulisan pure css (color:blue;) dan background-color:blue;
        const purePropValCss = g2.split(/\s+/g)//.match(/(?:\w+\-\w+\:\s*[^:]+\s*[\;]*)|(?:\w+\:\s*[^:]+\s*[\;]*)/g)
        if(Array.isArray(purePropValCss)){
            purePropValCss?.map(val => { // ?isi propval ke dalam variable propval
              if(!/(?:\w+\-\w+\:\s*[^:]+\s*[\;]*)|(?:\w+\:\s*[^:]+\s*[\;]*)/.test(val))return
              if(!val.endsWith(";"))throw new Error(`your pure css must containt semicolon ; at the end please insert semicolon like background-color:blue; your pure css is ${el.getAttribute(this.#important_data.canvas_attr)} ${line_error} element after body tag`)
                prop_val += val
                // console.log("apa itu pure css ",val)
                // console.log("apa itu2 ",prop_val)
            })
        }

        // return {prop_val}
    
            prop_val_result({result:prop_val})
            // console.log("sparta ",prop_val)
    }

    /**
     * @desc translate 37 predefined by dev css algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     Val37PredefinedClassByDevTranslatorAlgoritm=({g2:raw_g2,prop_val_result,el=null,line_error}:t_Val37PredefinedClassByDevTranslatorAlgoritm_param)=>{
        const g2=stripBreakpointClasses(raw_g2)
        let prop_val="";
       const style_tag=Utils.$("#"+this.#important_data.attr_html_tag).textContent
        const dictionary_filter_by=({key}:t_dictionary_filter_by_param)=>{
            return Object.entries(this.#dicts).filter(val=>val[1][key] === true)
        }
       const dicts=dictionary_filter_by({key:"defined"})
          const formated_dicts=dicts.reduce((obj,value,idx)=>{
                obj[value[0]]={...value[1] as t_dicts}
               return obj
            },{} as Record<string,any>)
       
              //console.log("apakah valid ",formated_dicts)
       //console.log("data nih ",object.fromEntries(dicts))
         // check for existed class in style tag
                // ini untuk mengambil semua class yang didefinisikan
                // * ini untuk mengambil semua 37 class yang didefinisikan
              const  existed_in_style_tag = g2.split(/\s+/)//.match(/^\w+-\d+$/g) //jika pakai g2.match(/^\w+-\d+$/g) dia hanya akan cari 1 nilai yang cocok dan tidak mengembalikan banyak data karena ada diawali ^ dan diakhiri $ dan regex akan menemukan pola yang cocok lalu dia akan mengambil dan sudah itu aja tidak akan mengambil banyak data solusinya adalah menggunakkan regex_expression.test(val) 
        
            existed_in_style_tag?.map(val => {
                 if(!/^\w+-\d+$/.test(val))return
                // console.log("console all val  ",val)
                // ! jika berisi hal yang sama ambil yang terakhir
                //? val berisi classname utility mt-4 dst
                // ? dia adalah penerima 37 class yang didefinisikan oleh developer
                // ?apakah dia valid ada di dicts
                const splited_val = val.split("-")
                const res_val_key = splited_val[0]
                // console.log("curiga ",this.#dicts["py"].first)
                // console.log("curiga ",resValKey)
                const res_val = splited_val[1]
                const res_val_data = formated_dicts[res_val_key]?.first
                // console.log("console 1 ",splited_val)
                 //console.log({res_val_key,res_val})
                // ?cari dulu apakah dia ada di styletag [sudah tergenerate sebanyak 37 lewat 37 atau lebih maka dianggap tidak ngefek atau return]
                // ?logikanya kalau dia adalah defined class dan dia adalah valid[sudah ada didalam dicts] maka dia sudah dianggap memenuhi syarat | diproses [ditranslate ke css prop:value;]
                //? sebenarnya bisa langsung ditranslate ke regular css property:value; tapi ini untuk mengasah skill problem solving admin karena masih nub
                //? dan juga nanti melakukan cheking di styletag sangat berguna jika untuk mengecek apakah class sudah dibuat di dalam tag ?gunakkan sebagai class atau return agar kode program tidak dieksekusi : buat classnya beserta prop:val; lalu append ke dalam styletag
                // ! bug potential jika user mengubah 37 defined class menjadi lebih dari 37 maka bug akan appear karena jika ada \\w+{2,2}-45\ maka hanya dilimit sampai 37 
                      const throw_error= new Error(`error make sure your style is valid defined class [1 until 37] ${splited_val.join("-")} ${line_error} element after body tag `, el)
              if ( res_val_data == undefined)throw throw_error //
                      //if(res_val > 37)console.log(splited_val.join("-"))//validasi untuk 37 defined class lalu throw error
                      if(!style_tag.includes(splited_val.join("-")))throw throw_error//validasi untuk 37 defined class lalu throw error
                // console.log("hei its me ",{res:res_val,data:res_val_data})
                //? lakukan pengisian di propval | translating utility class into pure css
                    //? 37 defined class
                    // !bug jika diubah oleh user atau admin misal dari px ke rem maka mereka akan kesulitan saat menggunakkan dinamyc class karena ini udah aku rubah 37 class defined by dev dari px ke rem kok pas gunain dynamic class kok malah jadi px?? solusinya grab value berdasarkan pola regex \\.${val}[{\s^{}]+([^{}]+)[}]{1,1} ini dynamic regex ,di dalam style tag lalu ambil css value berdasarkan group 
                // propVal += `${resValData}:${resVal}px;`
                // !bug
                //? sebenarnya untuk mencocokkan dan mengambil defined class di styletag lalu diambil propvalnya | ditranslate jadi pure css tetapi karena sudah dicheck resvalnya maka dia valid merupakkan 37 defined class jadi langsung bisa ditranslate aja
                // ?ekperimental untuk mengasah skill koding admin karena admin agak sedikit nub
                //? check apakah ada classname di dalam style tag
                // ! intinya regex2BasedLoop itu dynamic regex yang mencari berdasarkan looping value contohnya 
                const regex2BasedLoopPatern=`\\.${val}[{\s^{}]+([^{}]+)[}]{1,1}`//.mt-37{}
                const regex2BasedLoop = new RegExp(regex2BasedLoopPatern, 'g')
                    // console.log("whats up ",this.#style_tags)
                const styleTagEl = Utils.$("#"+this.#important_data.attr_html_tag)
                if(!styleTagEl)return
                const searchStyleTag = styleTagEl.textContent.matchAll(regex2BasedLoop),
                    //? saat dispread maka searchStyleTag ,iteratornya habis dan di konversi jadi array di result_value jika ada group maka dia akan jadi nested array atau aray Multidimensi  
                    result_value = [...searchStyleTag]
                    // console.log("ekpextasi",result_value?.[0]?.[1])
                // jika ketemu ? ![] pakai classnya
                // console.log("bercerita ",Utils.$(this.#style_tags).textContent)
                if (result_value.length > 0) { 
                    // console.log("ekpextasi",result_value[0][1])
                   result_value.map(val=>{
                        // console.log("val 3737 ",val)
                        prop_val += `${val[1]}`
                   })
                }
                // !ketemu && length 0 created the class
                if (result_value.length < 1) { // console.log("creating class")
                }
                // console.log([...searchStyleTag])

            })
            // console.log("nai koto ga arimasu ",prop_val)
            // console.log(existedInStyleTag)
            prop_val_result({result:prop_val})
    }


    /**
     * @desc translate 37 predefined by dev css algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     variantsPredefinedClassByDevTranslatorAlgoritm=({el=null,line_error=null,g2:raw_g2,prop_val_result}:t_variantsPredefinedClassByDevTranslatorAlgoritm_param)=>{
        const g2=stripBreakpointClasses(raw_g2)
        let prop_val="";
        const style_tag=this.#important_data.attr_html_tag
        const style_el=Utils.$("#"+style_tag)
        const styleTag =style_el.textContent
        // ?dinclass: it catch the value of 10 all variants such as border-color bg etc
        // ? apakah polanya cocok
        //!bug appear because why are u use the classes wichis your duty is to tranlate dynamic class ?? use groupnumb2 
        const regexs_4_variants=/(\w+)-\w+-\d+/g
        const variants_iterator=g2.matchAll(regexs_4_variants)
        const spreaded_variants_datas=[...variants_iterator]
        spreaded_variants_datas.map(val=>{
            // ? apakah ada di dicts 
            // console.log(val)
            // console.log(groupnum2)
            const rgx_string=val
            const g0=val[0]
            const g1=val[1]
         // console.log("yami no ronri ",g1)

        const dicts = this.#dicts
            const validate_data_variant=dicts[g1]
            // ?validasi untuk agar meyakinkan admin bahwa class ada didalam style tag karena jika ada di dicts maka tentunya ada di style tag dan tidak undefined
                 
            if(validate_data_variant != undefined){
                // ?validasi adakah di style tag
                const regex_4_check_to_style_tag=`\\.${g0}[{\s]+([^}]+)[\s}]+`
                const dynamic_regex_4_variants=new RegExp(regex_4_check_to_style_tag,"g")
                const [result_variants_regexs]=[...styleTag.matchAll(dynamic_regex_4_variants)]
                // console.log("lupa apaan ini ",styleTag)
                // console.log("lupa apaan ini ",result_variants_regexs)
                if(result_variants_regexs != undefined){
                    prop_val+=result_variants_regexs[1]
                    // console.log("mada ",result_variants_regexs[1])
                }else{
                 // if(el.className.textContent.match(/\w+-\w+-[10-90]/g)){
                   // alert("nice")
                 // }
                  // kalau gak ada 10 variant yang valid maka return 
                    const check=el?.className
                          if(check===undefined || check === "")return
                 // console.log("apa itu scale ",check)
                         // if(check.match(/\w+-\w+-(10|20|30|40|50|60|70|80|90)/g))return 
                          //if(!check.match(/\w+-\w+-(10|20|30|40|50|60|70|80|90)/g))return 
                  //console.log("yuka kenapa ya ",check)
                  throw new Error(`please make sure to write the the utility class correct format like bg-blue-(10 until 90) etc ${line_error} element after body tag `,el)
                }
                
                //console.log("lupa apaan ini ",g0)
                //console.log("lupa apaan 2 ",g1)
            }

          prop_val_result({result:prop_val})
        })
    
    }


} //?end of class

export {
  MassTranslators
}