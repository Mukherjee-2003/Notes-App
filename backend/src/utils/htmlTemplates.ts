const verifyEmailTemplate = (url: string) => `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Verify Email</title>
</head>
<body style="font-family: sans-serif; padding: 20px; color: #333333;">

  <h2>Welcome!</h2>
  
  <p>Please verify your email address by clicking the button below.</p>
  
  <p style="margin: 25px 0;">
    <a href="${url}" style="background-color: #000000; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
      Verify Email
    </a>
  </p>
  
  <p style="color: #666666; font-size: 14px;">
    This verification link will expire in 15 minutes.
  </p>
  
  <hr style="border: 0; border-top: 1px solid #eeeeee; margin-top: 30px;">
  <p style="color: #999999; font-size: 12px;">Notes App</p>

</body>
</html>`;

const forgotPasswordTemplate = (url: string) => `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Reset Password</title>
</head>
<body style="font-family: sans-serif; padding: 20px; color: #333333;">
  <h2>Reset Your Password</h2>
  <p>We received a request to reset your password. Click the button below to choose a new one.</p>
  <p style="margin: 25px 0;">
    <a href="${url}" style="background-color: #000000; color: #ffffff; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
      Reset Password
    </a>
  </p>
  <p style="color: #666666; font-size: 14px;">
    If you did not request this, you can safely ignore this email. This link will expire in 15 minutes.
  </p>
  <hr style="border: 0; border-top: 1px solid #eeeeee; margin-top: 30px;">
  <p style="color: #999999; font-size: 12px;">Notes App</p>
</body>
</html>`;

export { verifyEmailTemplate,forgotPasswordTemplate };
