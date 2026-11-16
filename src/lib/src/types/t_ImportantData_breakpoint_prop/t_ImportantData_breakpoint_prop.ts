import type { t_data_drawers_param } from "../t_data_drawers_param/t_data_drawers_param"

type t_ImportantData_breakpoint_prop = {
    [key: string]: unknown
    data_drawers: (param?: t_data_drawers_param) => string
    draws_breakpoints: () => string
    replace_placeholder: (param: { br: string | null, replace: string | null }) => string
}

export type {
    t_ImportantData_breakpoint_prop
}
