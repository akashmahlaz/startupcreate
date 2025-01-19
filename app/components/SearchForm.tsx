import Form from "next/form";
import {SearchFormReset} from "@/app/components/SearchFormReset";

export function SearchForm({query} :{query?: string}) {

    return(
        <>
            <Form action={'/'} className={'search-form'}>
                <input className={'search-input'}
                       placeholder={'Search Startups...'}
                       name={'query'}
                       defaultValue={query}
                />
                <div className={'flex gap-2 '}>
                    {query && <SearchFormReset/>}


                </div>
                <button type="submit" className={'search-btn text-white'}>S</button>

            </Form>
        </>
    )

}