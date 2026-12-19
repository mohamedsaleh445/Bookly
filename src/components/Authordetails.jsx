import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Relatedwork from "./Relatedwork"

export default function Authordetails() {

    const { '*': id } = useParams()
    const [author, setauthor] = useState('')
    const [authorimg, setauthorimg] = useState()
    console.log(id);

    async function getAuthorDetails() {
        const { data } = await axios.get(`https://openlibrary.org/${id}.json`)
        console.log(data)
        setauthor(data)
        const authorid = data.key.split('/').pop()
        console.log(authorid);
        setauthorimg(`https://covers.openlibrary.org/a/olid/${authorid}.jpg`)

    }

    useEffect(() => {
        getAuthorDetails()
    }, [])

    return (
        <>
            <div className="max-w-7xl mx-auto py-20">

                <div className="py-10">
                    <h1 className="maintext text-center">Author Details</h1>
                </div>
                <div>
                    {author && (
                        <div className="flex flex-col lg:flex-row px-2 items-center gap-7 capitalize">
                            <div>
                                <img src={authorimg} className="max-w-60 min-w-60" alt={author.name} />
                            </div>
                            <div>
                                <h1 className="maintext underline">{author.name}</h1>
                                <h1>born in : {author.birth_date}</h1>
                                <h1>died in : {author.death_date}</h1>
                                <p>{typeof author.bio === "string" ? author.bio : author.bio?.value}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Relatedwork value={id} />

        </>
    )
}
