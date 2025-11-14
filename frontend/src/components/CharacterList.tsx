import {useEffect, useState} from "react";
import fetchJSON from "../util/ApiHook.tsx";
import type GameCharacterStats from "./GameCharacter.tsx";

export function CharacterList() {
  const [characters, setCharacters] = useState<GameCharacterStats[]>([])

  useEffect(() => {
    fetchJSON("GET", "/characters").then(it => it.json()).then(it => setCharacters(it))
  }, []);

  return (
    <>
    <div className="CharacterList">
      {characters.map(character =>
        <div key={character}>
          {character.name}
      )}
    </div>
    </>
  )

}