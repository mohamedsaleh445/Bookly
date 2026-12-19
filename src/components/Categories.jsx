import Cards from "./Cards"
import { useEffect, useState } from "react"
import axios from "axios"
import SliderImport from "react-slick";

export default function Categories() {
    const Slider = SliderImport.default ?? SliderImport;
    const [category, setcategory] = useState([])
    const [choosecat, setchoosecat] = useState('bestseller')

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: false,

                }
            },]
    }

    async function getCategories() {
        const { data } = await axios.get(`https://shlf.bid/api/v1/tags`)
        setcategory(data.tags)
        console.log(data.tags);

    }

    function getcategoryname(value) {
        setchoosecat(value)
    }

    useEffect(() => {
        getCategories()
    }, [])


    return (
        <>
            <div className="w-full mx-auto py-10 ">

                <div className="w-3/4 mx-auto gap-5">
                    <div className="slider-container">
                        <Slider {...settings}>
                            {category.map((cat) => (
                                <button onClick={() => getcategoryname(cat.slug)} key={cat.works}
                                    className="border-2 hover:border-white border-[var(--maincolor)] text-wrap text-center rounded-xl p-2 
                                hover:bg-[var(--maincolor)] hover:text-white transition" >{cat.slug}</button>
                            ))}
                        </Slider>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto">
                <Cards catselcted={choosecat} />

            </div>
        </>
    )
}
