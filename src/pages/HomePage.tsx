import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import "./HomePage.css";

type Task = {
  id: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  tagColor?: string;
};
type UserSettings = {
  themeColor: string;
  workStart: string;
  workEnd: string;
};

const WINDOW_HOURS = 3;
const PIXELS_PER_HOUR = 110;
const LINE_POSITION = 25;
const TIMELINE_HEIGHT = 400;

export default function HomePage() {
  const navigate = useNavigate();

  const [tasks, setTasks] =
    useState<Task[]>([]);
    const [settings, setSettings] =
  useState<UserSettings | null>(null);
  async function loadSettings() {
  try {
    const res =
      await api.get(
        "/UserSettings"
      );

    setSettings(res.data);
  }
  catch (err) {
    console.log(err);
  }
}
function timeToMinutes(
  value?: string
) {
  if (!value)
    return 0;

  const parts =
    value.split(":");

  const h =
    Number(parts[0] || 0);

  const m =
    Number(parts[1] || 0);

  return h * 60 + m;
}
  const [username, setUsername] =
    useState("");

  const [now, setNow] =
    useState(new Date());

  useEffect(() => {
    loadTasks();
    loadName();
    
loadSettings();

    const timer =
      setInterval(() => {
        setNow(new Date());
      }, 1000);

    return () =>
      clearInterval(timer);
  }, []);

  async function loadTasks() {
    try {
      const res =
        await api.get(
          "/tasks/today"
        );

      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function loadName() {
    try {
      const res =
        await api.get(
          "/users/current"
        );

      setUsername(
        res.data.username
      );
    } catch (err) {
      console.log(err);
    }
  }

  function toMinutes(
    time: string
  ) {
    const [h, m] =
      time.split(":");

    return (
      Number(h) * 60 +
      Number(m)
    );
  }

  function nowMinutes() {
    return (
      now.getHours() * 60 +
      now.getMinutes()
    );
  }

  /*
    линия фиксированная
    время и задачи двигаются
  */
  function getTaskTop(
    task: Task
  ) {
    const diffMinutes =
      nowMinutes() -
      toMinutes(
        task.startTime
      );

    const linePx =
      (LINE_POSITION / 100) *
      TIMELINE_HEIGHT;

    return (
      linePx -
      (diffMinutes / 60) *
        PIXELS_PER_HOUR
    );
  }

  function getTaskHeight(
    task: Task
  ) {
    const duration =
      toMinutes(
        task.endTime
      ) -
      toMinutes(
        task.startTime
      );

    return Math.max(
      (duration / 60) *
        PIXELS_PER_HOUR,
      60
    );
  }

  function getCurrentTask() {
    const current =
      nowMinutes();

    return (
      tasks.find(
        (task) =>
          current >=
            toMinutes(
              task.startTime
            ) &&
          current <=
            toMinutes(
              task.endTime
            )
      ) || null
    );
  }

  const currentTask =
    getCurrentTask();

  const hours =
    Array.from(
      {
        length:
          WINDOW_HOURS + 2,
      },
      (_, i) => {
        const d =
          new Date(now);

        d.setHours(
          now.getHours() -
            1 +
            i,
          0,
          0
        );

        return d;
      }
    );

  const time =
    now.toLocaleTimeString(
      "ru-RU",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  const date =
    now.toLocaleDateString(
      "ru-RU",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
      }
    );

  return (
    <div className="home-page">

      {/* header */}
      <div className="header">
        <h1>
          задачи на сегодня
        </h1>

        <div className="profile-block">
          <span>
            {username}
          </span>

          <button
            className="profile-btn"
            onClick={() =>
              navigate(
                "/profile"
              )
            }
          >
            👤
          </button>
        </div>
      </div>

      {/* content */}
      <div className="content">

        {/* timeline */}
        <div className="timeline-wrapper">
          

          <div className="time-labels">
            {hours.map(
              (d) => (
                <div
                  key={d.toISOString()}
                  className="time-mark"
                  style={{
                    top:
                      getTaskTop(
                        {
                          id: 0,
                          title: "",
                          description:
                            "",
                          startTime:
                            `${d
                              .getHours()
                              .toString()
                              .padStart(
                                2,
                                "0"
                              )}:00`,
                          endTime:
                            `${d
                              .getHours()
                              .toString()
                              .padStart(
                                2,
                                "0"
                              )}:00`,
                        }
                      ),
                  }}
                >
                  {d
                    .getHours()
                    .toString()
                    .padStart(
                      2,
                      "0"
                    )}
                  :00
                </div>
              )
            )}
          </div>

          <div className="timeline">
            {settings && (
              <div
                className="work-zone"
                style={{
                  top:
                    `${timeToMinutes(
                      settings.workStart
                    ) / 4}px`,

                  height:
                    `${
                      (
                        timeToMinutes(
                          settings.workEnd
                        )
                        -
                        timeToMinutes(
                          settings.workStart
                        )
                      ) / 4
                    }px`
                }}
              />
            )}

            <div className="current-line" />

            {tasks.map(
              (task) => (
                <div
                  key={task.id}
                  className="task-card"
                  style={{
                    top:
                      `${getTaskTop(
                        task
                      )}px`,
                    height:
                      `${getTaskHeight(
                        task
                      )}px`,
                    background:
                      task.tagColor ||
                      "#d9d9d9",
                  }}
                  onClick={() =>
                    navigate(
                      `/tasks/${task.id}/edit`
                    )
                  }
                >
                  {task.title}
                </div>
              )
            )}
          </div>
        </div>

        {/* task info */}
        <div className="task-info">
  {currentTask ? (
    <>
      <h2>
        {currentTask.title}
      </h2>

      <div className="task-info-time">
        {currentTask.startTime}
        {" — "}
        {currentTask.endTime}
      </div>
      <p>
        {
        currentTask.description
        }
        </p>
            </>
          ) : (
            <h2>
              сейчас свободно 🎉
            </h2>
          )}
        </div>

        {/* clock */}
        <div className="clock-panel">
          <div className="clock">
            {time}
          </div>

          <div className="date">
            {date}
          </div>
        </div>
      </div>

      {/* footer */}
      <div className="footer">

        <button
          onClick={() =>
            navigate(
              "/create-task"
            )
          }
        >
          добавить задачу
        </button>

        <button
          onClick={() =>
            navigate(
              "/week"
            )
          }
        >
          посмотреть неделю
        </button>

      </div>
    </div>
  );
}