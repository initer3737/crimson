import type { t_class_name_param } from "../t_class_name_param/t_class_name_param"

//intersection type
type t_convert_to_pure_css_param=t_class_name_param &{
    prop_val:String,
    result:Function,
    is_raw:boolean
}

export type {
    t_convert_to_pure_css_param
}