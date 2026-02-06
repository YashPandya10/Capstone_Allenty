export class User {
  FullName: string;
  Email: string;
  Password: string;

  constructor(fullName: string, email: string, password: string) {
    this.FullName = fullName;
    this.Email = email;
    this.Password = password;
  }
}
