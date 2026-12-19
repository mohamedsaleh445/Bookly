import axios from "axios"
import { Link } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { favourite } from '../context/favourite'

export default function Cards({ catselcted }) {

    const [cards, setcards] = useState([])
    const { myfavourite, addfavourite, removefavourite } = useContext(favourite)

    async function getBooks(catselcted) {

        try {
            const subject = catselcted.trim().toLowerCase();
            const { data } = await axios.get(`https://openlibrary.org/subjects/${subject}.json`)
            const res = data.works
            console.log("Request URL:", `https://openlibrary.org/subjects/${catselcted}.json`);
            console.log("Response:", data);
            setcards(res || [])
            // console.log(res);
            return res
        } catch (error) {
            console.log("Error message:", error.message);
            console.log("Error code:", error.code);
            console.log("Error response:", error.response);
        }
    }


    useEffect(() => {
        getBooks(catselcted)
    }, [catselcted])
    return (
        <>
            <div className="grid grid-cols-1 px-2 lg:grid-cols-4 gap-3 ">
                {cards.map((card) => {
                    const isFavourite = myfavourite.some(
                        (item) => item.key === card.key
                    )
                    return (
                        <div key={card.key} className="card relative ">
                            <div className="absolute top-3 right-2">
                            </div>
                            <img src={`https://covers.openlibrary.org/b/id/${card.cover_id}-M.jpg`} className="w-3/4 rounded-md mx-auto h-80" alt={card.cover_id} />
                            <div className="mx-4">
                                <h1 className="text-center line-clamp-1 py-2">{card.title}</h1>
                                <p className="line-clamp-1">author:{card.authors[0].name}</p>
                                <p className="py-2">publish year:<span>{card.first_publish_year}</span></p>
                                <h4 className="my-3">rating : <i className="fa-solid fa-star" style={{ color: "rgb(255,212,59)" }}></i>4.7</h4>
                            </div>
                            <div className="flex gap-2 justify-center px-1">
                                <Link to={`/bookdetails${card.key}`} className="mainbtn text-nowrap "> view more</Link>
                                <button onClick={() =>
                                    isFavourite
                                        ? removefavourite(card.key)
                                        : addfavourite(card)
                                }
                                    className="thirdbtn text-sm text-nowrap"
                                >
                                    {isFavourite ? '- Favourite' : '+ Favourite'}</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}