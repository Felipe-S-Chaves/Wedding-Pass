document.getElementById("btnSignIn").addEventListener("click", async () => {
  const mail = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const errorBox = document.getElementById("loginError");

  errorBox.style.display = "none";

  if (!mail || !password) {
    errorBox.textContent = "Preencha e-mail e senha.";
    errorBox.style.display = "block";
    return;
  }

  try {
    const data = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify({ mail, password }),
    });

    setSession(data);
    window.location.href = "wedding-pass-dashboard.html";
  } catch (err) {
    errorBox.textContent = err.message || "Não foi possível entrar.";
    errorBox.style.display = "block";
  }
});

document.getElementById("password").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btnSignIn").click();
});