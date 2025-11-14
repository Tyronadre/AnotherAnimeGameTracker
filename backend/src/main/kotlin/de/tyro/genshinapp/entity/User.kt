package de.tyro.genshinapp.entity

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.OneToMany

@Entity
open class User {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    @Column(nullable = false)
    open var id: Long? = null

    @Column(nullable = false)
    open var name: String? = null
    @Column(nullable = false)
    open var email: String? = null

    @OneToMany
    var users: MutableSet<GameCharacterStats> = mutableSetOf()

}