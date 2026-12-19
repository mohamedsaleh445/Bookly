import { useContext } from "react"
import { Link } from "react-router-dom"
import { favourite } from "../context/favourite"

export default function MyFavourite() {

    const { myfavourite, removefavourite } = useContext(favourite)
    console.log(myfavourite)

    return (
        <div>
            <h1 className="text-3xl text-center font-bold capitalize pt-20">my favourite</h1>
            <div>
                {myfavourite.length > 0 ? <div className="grid grid-cols-1 px-2 lg:grid-cols-4 gap-3 ">
                    {myfavourite.map((card) => (
                        <div key={card.key} className="card relative ">
                            <div className="absolute top-3 right-2">
                            </div>
                            <img src={`https://covers.openlibrary.org/b/id/${card.cover_id}-M.jpg`} className="w-3/4 rounded-md mx-auto h-80" alt={card.cover_id} />
                            <div className="mx-4">
                                <h1 className="text-center line-clamp-1 py-2">{card.title}</h1>
                                <p className="line-clamp-1">author:{card.authors?.[0]?.name || 'Unknown author'}</p>
                                <p className="py-2">publish year:<span>{card.first_publish_year}</span></p>
                                <h4 className="my-3">rating : <i className="fa-solid fa-star" style={{ color: "rgb(255,212,59)" }}></i>4.7</h4>
                            </div>
                            <div className="flex gap-2 justify-center px-1">
                                <Link to={`/bookdetails${card.key}`} className="mainbtn "> view more</Link>
                                <button className="thirdbtn" onClick={() => removefavourite(card.key)}>remove favourite</button>
                            </div>
                        </div>
                    ))}
                </div> :
                    <div>
                        <h1 className="text-center pt-10 text-slate-700 font-semibold text-3xl capitalize">no favourite to show</h1>
                    </div>}
            </div>
        </div>
    )
}
