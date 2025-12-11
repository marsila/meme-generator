import { useEffect, useState } from "react"

export default function Main() {
const [meme, setMeme] = useState({ 
    imgURL:'http://i.imgflip.com/1bij.jpg' , 
    topText:'One does not simply', 
    bottomText:'Walk into Mordor'
})

const [memesArray, setMemesArray] = useState([]);

const handleInputChange = (e) =>{
    const {value, name} = e.currentTarget;
    setMeme(prevMeme => ({
        ...prevMeme, 
        [name] : value
    }))       
}

useEffect(()=> {
    fetch('https://api.imgflip.com/get_memes')
    .then(res=> res.json())
    .then(data => setMemesArray(data.data.memes))
},[])

const getNewMeme = () => {
    let i = Math.floor(Math.random()*101);
    console.log(i);
    setMeme(prevMeme => ({
        ...prevMeme,
        imgURL:memesArray[i].url
    }))
    
}

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleInputChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        value={meme.bottomText}
                        onChange={handleInputChange}
                    />
                </label>
                <button onClick={getNewMeme}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imgURL} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}