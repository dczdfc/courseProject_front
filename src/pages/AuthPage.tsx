import { useState } from "react";
import { registerUser, loginUser } from "../api/bigApiWeb";
import { useNavigate } from "react-router-dom";
import "../styles/authPage.css";

export default function AuthPage() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [gustRegistrated, setGustRegistrated] = useState(false);

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setError("");

    try {
      if (isLogin) {
        const result =
          await loginUser({
            email,
            password,
          });

        localStorage.setItem(
          "token",
          result.token
        );

        navigate("/home");
      } else {
        await registerUser({
          username,
          email,
          password,
        });

        setIsLogin(true);
        setGustRegistrated(true);
      }
    } catch (err: any) {
      console.error(err);

      setError(
        err.response?.data ||
          "что-то пошло не так"
      );
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">
          {isLogin
            ? "С возвращением"
            : "Создать аккаунт"}
        </h2>

        <p className="auth-subtitle">
          в планировщик
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={
              isLogin ? "active" : ""
            }
            onClick={() =>
              setIsLogin(true)
            }
          >
            Вход
          </button>

          <button
            type="button"
            className={
              !isLogin ? "active" : ""
            }
            onClick={() =>
              setIsLogin(false)
            }
          >
            Регистрация
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="auth-form"
        >
          {!isLogin && (
            <label>
              Username

              <input
                placeholder="Username"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
              />
            </label>
          )}

          <label>
            Email

            <input
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
            />
          </label>

          <label>
            Password

            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />
          </label>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}
          
          {gustRegistrated && (
            <div className="auth-success">
              {"вы зарегестрированны, теперь войдите"}
            </div>)
          }

          <button
            type="submit"
            className="auth-submit"
          >
            {isLogin
              ? "Войти"
              : "Регистрация"}
          </button>
        </form>

        <div className="auth-footer">
          {isLogin
            ? "Ахметов Арслан 241-338"
            : "итоговый проект"}
        </div>
      </div>
    </div>
  );
}