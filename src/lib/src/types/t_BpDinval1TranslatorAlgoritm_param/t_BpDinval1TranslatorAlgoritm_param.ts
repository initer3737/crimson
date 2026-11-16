import type { t_prop_val_result_param } from "../t_prop_val_result_param/t_prop_val_result_param"

type t_BpDinval1TranslatorAlgoritm_param = {
    g2: string,
    el: null | string | HTMLElement | undefined | object,
    line_error: string | number | null,
    prop_val_result: string | (({ result }: t_prop_val_result_param) => void)
}

export type {
    t_BpDinval1TranslatorAlgoritm_param
}
