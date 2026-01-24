import axios from 'axios';
import React, { useEffect, useState } from 'react'

const EventTask1 = () => {

    let [api, setApi] = useState([]);
    const [state, setState] = useState({
        quote: "",
        author: "",
        id: Date.now(),
    });

    useEffect(() => {
        axios.get("http://localhost:8080/quotes").then((res) => {
            setApi(res.data)
        });
    }, [])

    let handleChange = (e) => {
        setState({ ...state, [e.target.name]: e.target.value })
        console.log(state);
    }

    let handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8080/quotes", state).then(() => {
            setState({
                quote: "",
                author: "",
                id: Date.now(),
            });
            axios.get("http://localhost:8080/quotes").then((res) => {
                setApi(res.data)
            });
        });
    }
    // 9890704901

    return (
        <div>

            <div>
                <form onSubmit={handleSubmit}>
                    <input onChange={handleChange} type="text" name='quote' placeholder='Enter Quote' /> <br /><br />
                    <input onChange={handleChange} type="text" name='author' placeholder='Enter Author' /> <br /><br />
                    <button >Submit</button>
                </form>

            </div>
            <div>
                {
                    api.map((data) => {
                        return (
                            <div key={data.id}>
                                <h1>{data.id}</h1>
                                <h1>{data.author}</h1>
                                <p>{data.quote}</p>
                            </div>
                        )
                    })
                }
            </div>

        </div>

    )
}

export default EventTask1