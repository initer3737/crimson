//@ts-nocheck
import type { t_dicts } from "../../types/t_dicts/t_dicts";

 /**
         * @desc this is to store dictionary data for our library
   
 */
class Dictionary{
    constructor(){}
//?dictionary for translate the utility class start        
    /**
         * @desc ini buat mapping class utility kayak mt dll dan untuk mentranslate ke dalam bentuk css murni
         * @return object dari dicts
         * @desc it is for make a dictionary in order to translate utility class like w-*12rem* become width, or pt become padding-top , to make your code organize and easy to maintain 
         * @return object of dicts
         */
     #generate_dictionary() { // ? promise : class that defined by developer 37 class like pt-0{pading-top:0px;} and until 37
        const layout_box_model = {
            w: {
                first: "width",
                dinamic: true,
                defined: true
            },
            h: {
                first: "height",
                dinamic: true,
                defined: true
            },
            d: {
                first: "display",
                dinamic: true,
                defined: false
            },
            pos: {
                first: "position",
                dinamic: false,
                defined: false
            },
            idx: {
                first: "z-index",
                dinamic: true,
                defined: true
            },
            ovflow: {
                first: "overflow",
                dinamic: true,
                defined: false
            },
            bxsizing: {
                first: "box-sizing",
                dinamic: true,
                defined: false
            },
            box: {
                first: "box",
                dinamic: true,
                defined: false
            },
            trans: {
                first: "transform",
                dinamic: true,
                defined: false
            },

        },
            typography = {
                font: {
                    first: "font",
                    dinamic: true,
                    defined: false
                },
                fs: {
                    first: "font-size",
                    dinamic: true,
                    defined: true
                },
                fw: {
                    first: "font-wheight",
                    dinamic: true,
                    defined: false
                },
                fsty: {
                    first: "font-style",
                    dinamic: true,
                    defined: false
                },
                text: {
                    first: "text",
                    dinamic: true,
                    defined: false
                },
                textalign: {
                    first: "text-align",
                    dinamic: true,
                    defined: false
                },
                texttransf: {
                    first: "text-transform",
                    dinamic: true,
                    defined: false
                },
                textdeco: {
                    first: "text-decoration",
                    dinamic: true,
                    defined: false
                },
                lineh: {
                    first: "line-height",
                    dinamic: true,
                    defined: true
                },
                letterspace: {
                    first: "letter-spacing",
                    dinamic: true,
                    defined: true
                }
            },
            colors = {
                color: {
                    first: "color",
                    dinamic: true,
                    defined: true,
                    variant:true
                },
                bg: {
                    first: "background",
                    dinamic: true,
                    defined: true,
                    variant:true

                },
                bgs: {
                    first: "background-size",
                    dinamic: true,
                    defined: true,
                    variant:true

                },
                brdr: {
                    first: "border",
                    dinamic: true,
                    defined: true,
                    variant:true

                }
            },
            dicts:t_dicts = {
                ...colors,
                ...layout_box_model,
                ...typography,
                p: {
                    first: "padding",
                    dinamic: true,
                    defined: true
                },
                m: {
                    first: "margin",
                    dinamic: true,
                    defined: true
                },
                t: {
                    first: "top",
                    dinamic: true,
                    defined: true
                },
                l: {
                    first: "left",
                    dinamic: true,
                    defined: true
                },
                r: {
                    first: "right",
                    dinamic: true,
                    defined: true
                },
                b: {
                    first: "bottom",
                    dinamic: true,
                    defined: true
                }
            };
        ['p', 'm'].forEach(key => {
            ['t', 'l', 'r', 'b'].forEach(side => {
                const key2 = key + side // pt pl etc
                dicts[key2] = {
                    first: `${dicts[key]['first']
                        }-${dicts[side]['first']
                        }`,
                    dinamic: true,
                    defined: true
                }
            })
            dicts[key + 'x'] = {
                first: `${dicts[key]['first']
                    }-inline`,
                dinamic: true,
                defined: true
            }
            dicts[key + 'y'] = {
                first: `${dicts[key]['first']
                    }-block`,
                dinamic: true,
                defined: true
            }
        })
        //  console.log("why are no py ",dicts)
        // console.log("why are no py ",newsobj)

        return dicts

    }
//?dictionary for translate the utility class end

    get=()=>this.#generate_dictionary()
}

export {
    Dictionary
}