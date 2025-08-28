export interface TokenResponse {
  access_token?: string;
  refresh_token?: string;
}
export interface Storage {
  getAccessToken(): string | null;
  getRefreshToken(): string | null;
  setAccessToken(accessToken: string): void;
  setRefreshToken(refreshToken: string): void;
  cleanStorage(): void;
  setTokens(token: TokenResponse): void;
}

const ACCESS_TOKEN = "access_token";
const REFRESH_TOKEN = "refresh_token";

export const Storage: Storage = {
  setTokens(token: TokenResponse) {
    if (token.access_token !== undefined) {
      this.setAccessToken(token.access_token);
    }
    if (token.refresh_token !== undefined) {
      this.setRefreshToken(token.refresh_token);
    }
  },
  getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN);
  },
  getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN);
  },
  setAccessToken(token: string) {
    localStorage.setItem(ACCESS_TOKEN, token);
  },
  setRefreshToken(token: string) {
    localStorage.setItem(REFRESH_TOKEN, token);
  },
  cleanStorage() {
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
  },
};
