import { useState } from "react"

export default function Main() {
const [meme, setMeme] = useState({ 
    imgURL:'http://i.imgflip.com/1bij.jpg' , 
    topText:'One does not simply', 
    bottomText:'Walk into Mordor'
})

const handleInputChange = (e) =>{
    const {value, name} = e.currentTarget;
    setMeme(prevMeme => ({
        ...prevMeme, 
        [name] : value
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
                <button>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imgURL} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}