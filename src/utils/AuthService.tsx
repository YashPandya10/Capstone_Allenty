import { User } from "../types/User";

let registeredUsers: User[] = [];
let _currentUser: User | null = null; // track logged-in user

export class AuthService {
  static Register(user: User) {
    const existing = registeredUsers.find(x => x.Email === user.Email);
    if (existing) return { success: false, message: "Email already exists" };

    registeredUsers.push(user);
    _currentUser = user; // auto-login after registration
    return { success: true };
  }

  static Login(email: string, password: string) {
    const user = registeredUsers.find(
      x => x.Email === email && x.Password === password
    );

    if (user) {
      _currentUser = user; // set current user on login
      return { success: true, user };
    }
    return { success: false };
  }

  // <-- Add this for ProfileScreen
  static CurrentUser() {
    return _currentUser;
  }

  // Optional: Logout method
  static Logout() {
    _currentUser = null;
  }
}
