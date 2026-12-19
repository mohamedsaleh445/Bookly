import axios from 'axios'
import { useEffect, useState } from 'react'
import SliderImport from "react-slick";
import { Link } from "react-router-dom"



export default function Relatedwork({ value }) {
    const Slider = SliderImport.default ?? SliderImport;

    const [authorwork, setauthorwork] = useState([])
    const [favourite, setfavourite] = useState(false)

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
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

    async function getRelatedWork() {
        try {
            const { data } = await axios.get(`https://openlibrary.org/${value}/works.json`)
            console.log(data.entries);
            setauthorwork(data.entries)
        } catch (error) {
            console.log(error)
        }

    }
    function getId() {
        setfavourite(!favourite)
    }
    useEffect(() => {
        getRelatedWork()
    }, [value])


    return (
        <>
            <div className=' '>
                <h1 className='maintext'>Relatedwork</h1>
            </div>
            <div className=" mx-auto ">
                <div className="slider-container">
                    <Slider {...settings}>
                        {authorwork.map((book) => (
                            <div key={book.title} className="card relative ">
                                <div className="mx-4">

                                    <h1 className="text-center line-clamp-1 py-2"> book title : {book.title}</h1>
                                    <h3 className="text-center line-clamp-1 py-2"> created at : {book.created?.value}</h3>
                                </div>

                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </>
    )
}
