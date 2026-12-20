// Задача 4. Функції автентифікації (як у модулі 8):
// getSession(res: Response): Session — кука session з відповіді через
//   parseSetCookie(res, { map: true }).session із set-cookie-parser; немає куки — помилка
// registerUser(values: AuthFormValues) — POST /auth/register, повертає getSession(res)
// loginUser(values: AuthFormValues) — POST /auth/login, повертає getSession(res)
//   неуспішна відповідь — помилка з message з тіла відповіді
// Задача 5. logoutUser() — POST /auth/logout з куками в заголовку Cookie

export {};
