import { UserRepository } from '../repository/UserRepository';

export const UserService = {
  async getUserProfile(id: number) {
    return UserRepository.findById(id);
  }
};
