export type userVerifyPayload = {
  username: string;
    password: string;
    otp:string;
}

export type userVerifySuccessResponse = {
    success: boolean;
    message: string;
    data :{
        accessToken: string;
      username: string;
        expiresAt: string;
        qrstring: string | null;
    },
    errorCode: string;
}

export type userVerifyFailedResponse = {
    success: boolean;
    message: string;
    data: null;
    errorCode: string;
}