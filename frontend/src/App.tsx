import {useState} from 'react'
import './App.css'
import {CharacterList} from "./components/CharacterList.tsx";

function App() {
  type DisplayState =
    | { status: "CharacterDisplay" }
    | { status: "CharacterList" };
  const [displayState, setDisplayState] = useState<DisplayState>({status: "CharacterList"})

  return (
    <>
      <div>
        <h1>Another AnimeGame Tracker</h1>
        {displayState.status == "CharacterList" && CharacterList}


      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
