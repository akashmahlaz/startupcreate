import {SearchForm} from "@/app/components/SearchForm";

export default async function Home({searchParams}: {searchParams: Promise<{query: string}>
}) {
    const query = (await searchParams).query;
    return (
        <>
            <section className={'pink_container'}>
                <h1 className={'heading'}>
                    Pitch Your Startup, <br/>
                    Connect With Friends
                </h1>
                <p className={'sub-heading !max-w-3xl'}>
                    submit ideas, vote on pitches, and Get Noticed In Virtual competetion.
                </p>
                <SearchForm query ={query} />

            </section>

            <section className='section_container'>
                <p className={'text-30-bold'}>
                    { query ? `Search Results for ${query}` : 'All StartUps' }
                </p>
            </section>
        </>
    )
};