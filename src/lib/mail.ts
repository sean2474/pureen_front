import { google } from "googleapis";

// TODO: add i18n
export async function sendVerificationEmail(email: string, token: number): Promise<void> {  
  const CLIENT_ID = process.env.GOOGLE_EMAIL_CLIENT_ID;
  const CLIENT_SECRET = process.env.GOOGLE_EMAIL_CLIENT_SECRET;
  const REDIRECT_URI = "https://developers.google.com/oauthplayground";
  const REFRESH_TOKEN = process.env.GOOGLE_EMAIL_REFRESH_TOKEN;

  const oAuth2Client = new google.auth.OAuth2(
    CLIENT_ID,
    CLIENT_SECRET,
    REDIRECT_URI,
  );
  oAuth2Client.setCredentials({ refresh_token: REFRESH_TOKEN });
  const gmail = google.gmail({version: "v1", auth: oAuth2Client});

  const subject = "이메일 인증 요청";
  const encodedSubject = `=?UTF-8?B?${Buffer.from(subject).toString("base64")}?=`;

  const html = `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>이메일 인증번호</title>
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; background-color: #f4f4f4;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4; padding: 20px;">
          <tr>
            <td>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                <!-- Header -->
                <tr>
                  <td style="padding: 30px 30px 20px; text-align: center; border-bottom: 1px solid #eeeeee;">
                    <img src="https://vjwjqltxsurepnbpnpdu.supabase.co/storage/v1/object/sign/logos/main_logo_color.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJsb2dvcy9tYWluX2xvZ29fY29sb3IucG5nIiwiaWF0IjoxNzQyNTc1Mjc5LCJleHAiOjQ4OTYxNzUyNzl9.hdQQADPYHgaId53TjLHBXQEw_3qmtS0VyeNYEB-DOu4" alt="로고" style="max-width: 200px; height: auto;">
                  </td>
                </tr>
                
                <tr>
                  <td style="padding: 40px 30px;">
                    <h1 style="margin: 0 0 20px; font-size: 24px; line-height: 1.3; color: #333333; font-weight: 600;">이메일 인증번호 안내</h1>
                    <p style="margin: 0 0 15px; font-size: 16px; line-height: 1.5; color: #555555;">
                      안녕하세요, 퓨린피부과를 이용해 주셔서 감사합니다.
                    </p>
                    <p style="margin: 0 0 25px; font-size: 16px; line-height: 1.5; color: #555555;">
                      아래의 인증번호를 입력하여 이메일 인증을 완료해 주세요.
                    </p>
                    
                    <!-- Verification Code Box -->
                    <div style="background-color: #f8f9fa; border-radius: 6px; padding: 20px; text-align: center; margin: 30px 0;">
                      <p style="margin: 0 0 10px; font-size: 14px; color: #666666;">인증번호</p>
                      <p style="margin: 0; font-size: 32px; letter-spacing: 5px; font-weight: 700; color: #4263eb;">${token}</p>
                    </div>
                    
                    <p style="margin: 25px 0 15px; font-size: 16px; line-height: 1.5; color: #555555;">
                      인증번호는 발송 시점으로부터 <strong style="color: #4263eb;">10분간</strong> 유효합니다.
                    </p>
                    <p style="margin: 0 0 15px; font-size: 16px; line-height: 1.5; color: #555555;">
                      본 메일은 발신 전용이므로 회신되지 않습니다.
                    </p>
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td style="padding: 20px 30px 30px; text-align: center; background-color: #fafafa; border-top: 1px solid #eeeeee; border-radius: 0 0 8px 8px;">
                    <p style="margin: 0 0 10px; font-size: 14px; line-height: 1.5; color: #999999;">
                      본 메일은 회원가입 또는 계정 보안을 위한 필수 메일입니다.
                    </p>
                    <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #999999;">
                      © 김연진의 퓨린피부과의원. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `

  const emailContent =
    'From: "Dr. Pureen" <no-reply@drpueen.com>\n' +
    `To: ${email}\n` +
    `Subject: ${encodedSubject}\n` +
    "MIME-Version: 1.0\n" +
    'Content-Type: text/html; charset="UTF-8"\n' +
    "Content-Transfer-Encoding: 7bit\n" +
    "\n" +
    `${html}\n`;

  const base64EncodedEmail = base64Encode(emailContent);

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: base64EncodedEmail,
    },
  });
}

const base64Encode = (message: string) => {
  return Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
};