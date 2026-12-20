"use server";

// Задача 4.
// saveSession(session: Session) — без export: ставить куку session через cookies()
//   з атрибутами httpOnly, sameSite "lax", secure у production, path "/", maxAge
// registerAction(values: unknown) і loginAction(values: unknown):
//   authFormSchema.safeParse → { error: "Перевірте email і пароль." },
//   у try — сервіс і saveSession, помилку поверніть як { error },
//   після try…catch — redirect("/my")
// Задача 5. logoutAction() — logoutUser(), cookieStore.delete("session"), redirect("/login")
