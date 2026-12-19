import Categories from "./Categories";


export default function Home() {
    return (
        <>        <div className='w-full herobg py-20 text-center lg:text-start'>
            <div className=' mx-6 lg:py-5'>
                <h1 className='herotext'>find your next <br /> favourite book </h1>
                <p className="my-3">explore thousend  of books ,discover new authors ,
                    and enjoy a better reading experince </p>
                <button className='thirdbtn'>start exploring <i className='fa-solid fa-arrow-right'></i></button>
            </div>
        </div>

            <section>
                <Categories />
            </section>
        </>

    )
}
