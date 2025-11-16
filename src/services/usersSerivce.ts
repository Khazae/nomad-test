import type { User, UserDetails, UserListItem } from "../types/user";

class UserService {
  private _apiBase = "https://jsonplaceholder.typicode.com/";

  private async getResource<T>(url: string): Promise<T> {
    const res = await fetch(this._apiBase + url);

    if (!res.ok) {
      throw new Error(`Could not fetch ${url}, status: ${res.status}`);
    }

    return (await res.json()) as T;
  }

  // 1. Получить список всех пользователей
  public async getAllUsers(): Promise<UserListItem[]> {
    const res = await this.getResource<User[]>("users");
    return res.map(this._transformUserListItem);
  }

  // 2. Получить одного пользователя по ID
  public async getUser(id: number): Promise<UserDetails> {
    const res = await this.getResource<User>(`users/${id}`);
    return this._transformUserDetails(res);
  }

  // 3. Редактирование пользователя
  public async updateUser(
    id: number,
    data: Partial<User>
  ): Promise<Partial<User>> {
    const res = await fetch(this._apiBase + `users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error(`Could not update user ${id}, status: ${res.status}`);
    }

    return (await res.json()) as Partial<User>;
  }

  // DTO для списка
  private _transformUserListItem(user: User): UserListItem {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company?.name,
      city: user.address?.city,
    };
  }

  // DTO для деталей
  private _transformUserDetails(user: User): UserDetails {
    return {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company,
    };
  }
}

export default UserService;
