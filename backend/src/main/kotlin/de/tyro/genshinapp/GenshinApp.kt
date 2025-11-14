package de.tyro.genshinapp

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class GenshinApp

fun main(args: Array<String>) {
    runApplication<GenshinApp>(*args)
}
