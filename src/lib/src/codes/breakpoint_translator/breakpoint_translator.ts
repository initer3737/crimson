//@ts-nocheck
import { Breakpoints } from "../breakpoints/breakpoints"
import { CatchData } from "../catch_data/catch_data"
import { MassTranslators } from "../mass_translators/mass_translators"

/**
     * @desc mengolah algoritme breakpoint   */   
class BreakpointTranslatorAlgoritm{

  #catchs
  #breakoints 
  #mass_translator 
  #catch_data=new CatchData()
  constructor(){
    
    this.#mass_translator=new MassTranslators()
    this.#breakoints=new Breakpoints()
    this.#catchs=this.#catch_data.generateCatch()
  }

    /**
     * @desc translate dinval1 algoritm
     * @param {object} obj 
     * @param {string} obj.g2  
     * @param {(prop_val_result:{result:string})=>string} obj.prop_val_result 
    //  */
     BpDinval1TranslatorAlgoritm=({g2,el=null,line_error,prop_val_result})=>{
     
  }
  
}