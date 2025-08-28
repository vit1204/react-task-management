import { HttpClient } from ".";
import { Storage, type TokenResponse } from "./storage";

let renewHandler: (() => Promise<TokenResponse>) | undefined;

export const tokenHandle = {
  clean() {
    Storage.cleanStorage();
  },
  async renew(): Promise<void> {
    try {
      if (!renewHandler) {
        const refreshToken = Storage.getRefreshToken();
        if (!refreshToken) return;
        renewHandler = await HttpClient.request({
          url: "/auth/renew",
          method: "POST",
          data: refreshToken,
        });
      }
      const token: TokenResponse = await renewHandler!();
      Storage.setTokens(token);
    } catch (error) {
      console.log(error);
    } finally {
      renewHandler = undefined;
    }
  },
};
