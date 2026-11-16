//@ts-nocheck
/**
 * @desc it is class that store important data
 */
class ImportantData{
        #datas;
        attr_html_tag:string
        std_prefix:string
        style_tag:string
        canvas_attr:string
        root:string
        custom_elements_style:string
        custom_elements_dinamyc_class:string
        custom_elements_js:string
        custom_elements_var:string
        custom_elements:Array<string>
        breakpoints:t_ImportantData_breakpoint_prop
    constructor(){
        this.attr_html_tag="crimsonStyle"
        this.std_prefix="cr-"
        this.style_tag="style"
        this.canvas_attr="canvas-attr"
        this.root=":root"
        this.custom_elements_style="style-canvas"
        this.custom_elements_dinamyc_class="dinamyc-canvas"
        this.custom_elements_js="js-canvas"
        this.custom_elements_var="var-canvas"
        this.custom_elements=[this.custom_elements_js,this.custom_elements_dinamyc_class,this.custom_elements_style,this.custom_elements_var]
        this.breakpoints={
          xs:"max-width: 600px",
          sm:"min-width: 600px",
          md:"min-width: 768px",
          lg:"min-width: 992px",
          xl:"min-width: 1200px",
        
        //todo untuk mempermudah dalam pengaplikasian regex replace nantinya
          data_drawers:function({replace=null,br=null}={}){
            const data={
             xs:`@media only screen and (${this.xs}) {${replace}}`,
             sm:`@media only screen and (${this.sm}) {${replace}}`,
             md:`@media only screen and (${this.md}) {${replace}}`, 
             lg:`@media only screen and (${this.lg}) {${replace}}`,    
             xl:`@media only screen and (${this.xl}) {${replace}}`
            }
              const breakpoint_required=Object.keys(data).map((key)=>key)
               // console.log(breakpoint_required)
                if(br !== null && data[br] === undefined)throw new Error(`break point only ${breakpoint_required} ${br} is unkown `)
              return br!==null?data[br]:data
        },
      //},
          draws_breakpoints:function(){
            //console.log("br is ",this.xs)
            //`/* https://www.w3schools.com/howto/howto_css_media_query_breakpoints.asp*`
              return ""
                
      },
          /*
           * @desc untuk mereplace berdasarkan br:breakpoint misal xl lg sm xs 
           * @param {(string|null)} br
           * @param {(string|null)} replace
           * */
      replace_placeholder:function({br,replace}){
          return this.data_drawers({br,replace})
      }
    }
  //console.log(this.breakpoints.replace_placeholder({br:"xl",replace:"[\s\S]+?"}))
        // todo https://www.oscarbustos.dev/blog/modern-css-reset/
        this.reset_style=`
        /* 
        Modern CSS Reset
        A practical baseline for better web development
      */
      /*our roots to store variable css*/
      :root{
        --blue:dodgerblue;
      }
      /* 1. More intuitive box-sizing model */
      *, *::before, *::after {
        box-sizing: border-box;
      }
      
      /* 2. Remove default margin */
      * {
        margin: 0;
      }
      
      /* 3. Enable keyword animations */
      html {
        interpolate-size: allow-keywords;
      }
      
      body {
        /* 4. Add accessible line-height */
        line-height: 1.5;
        /* 5. Improve text rendering */
        -webkit-font-smoothing: antialiased;
        color: #111;
        background: #fff;
      }
      
      /* 6. Improve media defaults */
      img, picture, video, canvas, svg {
        display: block;
        max-width: 100%;
      }
      
      /* 7. Inherit fonts for form controls */
      input, button, textarea, select {
        font: inherit;
      }
      
      /* 8. Avoid text overflows */
      p, h1, h2, h3, h4, h5, h6 {
        overflow-wrap: break-word;
      }
      
      /* 9. Improve line wrapping */
      p {
        text-wrap: pretty;
      }
      h1, h2, h3, h4, h5, h6 {
        text-wrap: balance;
      }
      
      /* 10. Create a root stacking context */
      #root, #__next {
        isolation: isolate;
      }
        ${this.breakpoints.draws_breakpoints()}
        `
        this.#datas={
            html_attr:this.attr_html_tag,
            std_prefix:this.std_prefix,
            style_tag:this.style_tag,
            reset_style:this.reset_style,

        }
    }

    /**
     * @desc it is function to get datas from private properties internal class
     * @return new Set
     */
    get=()=>this.#datas

    get_colors(){
        //https://colorhunt.co/palette/0d1a631a2ca32845d6f68048
        //digenerate secara otomatis mainkan saturasi format hsl atau rgb
      const colors_data={
        blue:{rgb:[13,26,99]},
      }
      const nine_variants=[]
        Object.entries(colors_data).map(val=>{
            const [color_name,color_val]=val
            for(let i=1;i<=10;i++){
                const variant=i*10
                nine_variants.push({
                    [`${color_name}-${variant}`]:`rgba(${color_val.rgb[0]},${color_val.rgb[1]},${color_val.rgb[2]},${variant/100})`
                })
            }
        })
        return nine_variants
    }
}

export{
  ImportantData
}