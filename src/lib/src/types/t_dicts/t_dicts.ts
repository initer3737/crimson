type t_dicts_entry = {
    first: string
    dinamic?: boolean
    defined?: boolean
    variant?: boolean
    [key: string]: string | boolean | undefined
}

type t_dicts = {
    //keynya apa aja nilainya object dictionary
    [key: string]: t_dicts_entry
}

export type {
    t_dicts,
    t_dicts_entry
}
