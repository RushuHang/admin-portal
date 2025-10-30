export type loginPayload = {
  username: string;
    password: string;
}

export type loginSuccessResponse = {
  accessToken: string;
    username: string;
    expiresAt: string;
    qrstring: string;
}

export type loginFailedResponse = {
    success: boolean;
    message: string;
    localDateTime: string;
}
