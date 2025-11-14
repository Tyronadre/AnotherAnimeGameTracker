package de.tyro.genshinapp.controller

import de.tyro.genshinapp.entity.GameCharacter
import de.tyro.genshinapp.repository.GameCharacterRepository
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/characters")
class GameCharacterController (
    private val gameCharacterRepository: GameCharacterRepository,
    private val gameCharacterStatsRepository: GameCharacterRepository
){
    @GetMapping
    fun getAllCharacters(): Iterable<GameCharacter> {
        return gameCharacterRepository.findAll()
    }

    @GetMapping("/search")
    fun searchForCharacter(@RequestParam name: String): Iterable<GameCharacter> {
        return gameCharacterRepository.findByNameContainsIgnoreCase(name)
    }


}