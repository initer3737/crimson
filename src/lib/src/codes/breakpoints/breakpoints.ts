//@ts-nocheck
/**
     * @desc untuk mengolah breakpoints    */
import type { t_class_name_param } from "../../types/t_class_name_param/t_class_name_param"
import { CatchData } from "../catch_data/catch_data"
import { ImportantData } from "../important_data/important_data"

   

class Breakpoints{
  #catch_data=new CatchData()
  #important_data=new ImportantData()
  #strict_checker_breakpoint
  #catchs
  breakpoint_regex
  constructor(){
    this.breakpoint_regex=/@[\w]{2,2}\:?\S+/g as RegExp
    this.#strict_checker_breakpoint=/@[\w]{2,2}\:\S+/g
    this.#catchs=this.#catch_data.generateCatch()
  }

  /**
   * @desc breakpoint error checker to notify the webdev
   */
  #breakpoint_error_checker({class_name}:t_class_name_param){
      if(!this.#strict_checker_breakpoint.test(class_name))throw new Error("your beackpoint class must have : like @md:color-red-40")
  }
  /**
   * @desc kalau dia breakpoint[@md:color-blue-90] maka return, prevent breakpoint class to enter 
   */
  prevent_breakpoint_only({class_name}:t_class_name_param){
      this.#breakpoint_error_checker({class_name})
      return this.breakpoint_regex.test(class_name)
  }

  /**
   * @desc kalau dia bukan breakpoint maka return , prevent non breakpoint class type to enter aka break point class type can enter
   */
  includes_breakpoint_only({class_name}:t_class_name_param){
      this.#breakpoint_error_checker({class_name})
      return !this.breakpoint_regex.test(class_name)
  }


}


export {
  Breakpoints
}