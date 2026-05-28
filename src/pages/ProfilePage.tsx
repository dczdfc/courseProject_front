import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = "http://localhost:5266/api";

type Tab = "profile" | "tasks" | "stats";

type Task = {
  id: number;
  title: string;
  taskDate: string;
  startTime: string;
  taskStatus: number;
};

type HistoryItem = {
  id: number;
  taskId: number;
  actionType: string;
  actionTime: string;
};

type UserSettings = {
  id?: number;
  startHour: string;
  endHour: string;
  theme: string;
};

export default function ProfilePage() {
  const [tab, setTab] = useState<Tab>("profile");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const [settings, setSettings] = useState<UserSettings>({
    startHour: "09:00",
    endHour: "18:00",
    theme: "light",
  });

  const token = localStorage.getItem("token");

  const authHeaders = useMemo(
    () => ({
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
    [token]
  );

  useEffect(() => {
    loadTasks();
    loadHistory();
    loadSettings();
  }, []);

  async function loadTasks() {
    const res = await axios.get(`${API}/tasks`, authHeaders);
    setTasks(res.data);
  }

  async function loadHistory() {
    const res = await axios.get(`${API}/TaskHistory/my`, authHeaders);
    setHistory(res.data);
  }

  async function loadSettings() {
    try {
      const res = await axios.get(`${API}/UserSettings`, authHeaders);
      setSettings(res.data);
    } catch {
      // если настроек ещё нет
    }
  }

  async function saveSettings() {
    await axios.post(
      `${API}/UserSettings`,
      settings,
      authHeaders
    );

    alert("Настройки сохранены");
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f4f5f7",
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: "250px",
          background: "#fff",
          borderRight: "1px solid #ddd",
          padding: "30px",
        }}
      >
        <h2>Личный кабинет</h2>

        <MenuButton
          active={tab === "profile"}
          onClick={() => setTab("profile")}
        >
          Профиль
        </MenuButton>

        <MenuButton
          active={tab === "tasks"}
          onClick={() => setTab("tasks")}
        >
          Мои задачи
        </MenuButton>

        <MenuButton
          active={tab === "stats"}
          onClick={() => setTab("stats")}
        >
          Статистика
        </MenuButton>
      </aside>

      {/* CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        {tab === "profile" && (
          <section>
            <h2>Настройки пользователя</h2>

            <div style={{ marginBottom: 16 }}>
              <label>Рабочее время:</label>
              <br />

              <input
                type="time"
                value={settings.startHour}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    startHour: e.target.value,
                  })
                }
              />

              {" — "}

              <input
                type="time"
                value={settings.endHour}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    endHour: e.target.value,
                  })
                }
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label>Тема:</label>

              <select
                value={settings.theme}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    theme: e.target.value,
                  })
                }
              >
                <option value="light">
                  Светлая
                </option>

                <option value="dark">
                  Тёмная
                </option>
              </select>
            </div>

            <button onClick={saveSettings}>
              Сохранить
            </button>
          </section>
        )}

        {tab === "tasks" && (
          <section>
            <h2>Все задачи</h2>

            {tasks.map((task) => (
              <div
                key={task.id}
                style={{
                  background: "#fff",
                  padding: "16px",
                  marginBottom: "12px",
                  borderRadius: "12px",
                }}
              >
                <b>{task.title}</b>

                <div>
                  {task.taskDate}
                </div>

                <div>
                  {task.startTime}
                </div>
              </div>
            ))}
          </section>
        )}

        {tab === "stats" && (
          <section>
            <h2>Статистика</h2>

            <div
              style={{
                display: "flex",
                gap: 20,
                marginBottom: 30,
              }}
            >
              <StatCard
                title="Всего задач"
                value={tasks.length}
              />

              <StatCard
                title="История действий"
                value={history.length}
              />
            </div>

            <h3>Последние действия</h3>

            {history.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  padding: 12,
                  marginBottom: 10,
                  borderRadius: 10,
                }}
              >
                <b>{item.actionType}</b>

                <div>
                  task #{item.taskId}
                </div>

                <small>
                  {item.actionTime}
                </small>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

function MenuButton({
  children,
  active,
  onClick,
}: any) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "12px",
        borderRadius: "12px",
        border: "none",
        cursor: "pointer",
        background: active
          ? "#4f46e5"
          : "#eee",
        color: active
          ? "white"
          : "black",
      }}
    >
      {children}
    </button>
  );
}

function StatCard({
  title,
  value,
}: any) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        minWidth: "180px",
      }}
    >
      <div>{title}</div>

      <h2>{value}</h2>
    </div>
  );
}