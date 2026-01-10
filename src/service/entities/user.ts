import {BaseCRUDService} from "../base.ts"
import type {User} from "../../models/user"

class UserService extends BaseCRUDService<User> {
  constructor() {
    super("/users")
  }
}

export const userService = new UserService()