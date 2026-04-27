import { makeAutoObservable } from "mobx";
import { api } from "@/shared/api/api";

class AuthStore {
  user: any = null;
  accessToken: string | null = null;
  isLoggedIn: string = "pending";
  isCreatingUser: string = "pending";

  constructor() {
    makeAutoObservable(this);
  }

  async login(email: string, password: string) {
    this.isLoggedIn = "loading";
    try {
      const response = await api.post("/auth/login", { email, password });
      this.accessToken = response.data.accessToken;
      this.user = response.data.user;
      this.isLoggedIn = "success";
    } catch (error) {
      console.error("Ошибка при входе:", error);
      this.isLoggedIn = "failed";
      throw error;
    }
  }

  async createUser(email: string, password: string, userName: string) {
    this.isCreatingUser = "loading";
    try {
      const response = await api.post("/auth/register", { email, password, userName });
      this.accessToken = response.data.accessToken;
      this.user = response.data.user;
      this.isCreatingUser = "success";
    } catch (error) {
      console.error("Ошибка при регистрации:", error);
      this.isCreatingUser = "failed";
      throw error;
    }
  }
}

const authStore = new AuthStore();
export default authStore;
