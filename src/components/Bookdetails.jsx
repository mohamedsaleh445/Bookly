import axios from "axios";
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react"
import { favourite } from '../context/favourite'


export default function Bookdetails() {
    const { "*": id } = useParams()
    const { myfavourite, addfavourite, removefavourite } = useContext(favourite)

    const [bookdetails, setbookdetails] = useState(null)
    const [authorname, setauthorname] = useState('')

    async function getAutorName(value) {
        try {
            const { data } = await axios.get(`https://openlibrary.org/${value}.json`)
            setauthorname(data.name)
            console.log(data);

        } catch (error) {
            console.log(error);
        }

    }
    const isFavourite = bookdetails ?
        myfavourite.some((item) => item.key === bookdetails.key) : false

    async function getbookdetails(id) {
        try {
            const { data } = await axios.get(`https://openlibrary.org/${id}.json`)
            console.log(data);
            setbookdetails(data)
            const author = data.authors[0].author.key
            console.log(author);
            getAutorName(author)





        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getbookdetails(id)
    }, [id])



    return (
        <>
            <div className="max-w-7xl  py-20 px-5">
                <h1 className="maintext underline text-center">Book Details</h1>
            </div>
            {bookdetails && (
                <>
                    <div className="flex w-3/4 mx-auto gap-5 flex-col lg:flex-row items-center ">
                        <div>
                            <img src={`https://covers.openlibrary.org/b/id/${bookdetails.covers[0]}.jpg`} className="w-1/3 min-w-64 max-w-72" alt={bookdetails.title} />
                        </div>
                        <div>
                            <h1 className="secondtext py-10 underline">{bookdetails.title}</h1>
                            <p className="thirdtext"> {typeof bookdetails.description === "string"
                                ? bookdetails.description
                                : bookdetails.description?.value || "No description available"}</p>
                            <Link to={`/authordetails${bookdetails.authors[0].author.key}`} className="secondtext underline my-4">authors : {authorname}</Link>
                            <h3 className="capitalize text-xl text-green-700 font-semibold text-start">first publish date : {bookdetails.first_publish_date}</h3>
                        </div>

                    </div>
                    <div className="w-full text-center pt-3">
                        <button onClick={() =>
                            isFavourite
                                ? removefavourite(bookdetails.key)
                                : addfavourite(bookdetails)
                        }
                            className="thirdbtn text-sm text-nowrap"
                        >
                            {isFavourite ? 'remove Favourite' : 'add Favourite'}</button>
                    </div>
                </>
            )}

        </>
    )
}
