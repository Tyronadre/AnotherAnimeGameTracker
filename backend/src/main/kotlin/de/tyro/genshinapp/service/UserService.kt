package de.tyro.genshinapp.service

import de.tyro.genshinapp.entity.User
import de.tyro.genshinapp.repository.UserRepository
import org.springframework.stereotype.Service

@Service
class UserService(
    private val userRepository: UserRepository,
) {

    fun addUser(user: User): Boolean {
        user.email ?: return false

        val userFromDb = userRepository.findByEmail(user.email!!)
        userFromDb ?: return false

        userRepository.save(user)
        return true
    }

}