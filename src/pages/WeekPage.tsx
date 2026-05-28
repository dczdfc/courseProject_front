import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./WeekPage.css";

type Task = {
  id: number;
  title: string;
  taskDate: string;
  startTime: string;
  endTime: string;
  tagColor?: string;
};

const days = [
  "Пн",
  "Вт",
  "Ср",
  "Чт",
  "Пт",
  "Сб",
  "Вс",
];

export default function WeekPage() {
  const navigate = useNavigate();

  const [tasks, setTasks] =
    useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const res =
        await api.get("/tasks");

      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  function getWeekDates() {
    const today = new Date();

    const currentDay =
      today.getDay() === 0
        ? 7
        : today.getDay();

    const monday =
      new Date(today);

    monday.setDate(
      today.getDate() -
        currentDay +
        1
    );

    return Array.from(
      { length: 7 },
      (_, i) => {
        const date =
          new Date(monday);

        date.setDate(
          monday.getDate() + i
        );

        return date;
      }
    );
  }

  const weekDates =
    getWeekDates();

  function tasksForDate(
    date: Date
  ) {
    const value =
      date
        .toISOString()
        .split("T")[0];

    return tasks.filter(
      (t) =>
        t.taskDate === value
    );
  }

  return (
    <div className="week-page">
      <div className="week-header">
        <h1>
          Задачи на неделю
        </h1>

        <button
          onClick={() =>
            navigate(-1)
          }
        >
          ← назад
        </button>
      </div>

      <div className="week-grid">
        {weekDates.map(
          (date, index) => (
            <div
              key={index}
              className="day-column"
            >
              <div className="day-title">
                {days[index]}
              </div>

              <div className="day-date">
                {date.getDate()}
              </div>

              {tasksForDate(
                date
              ).map((task) => (
                <div
                  key={task.id}
                  onClick={() =>
                        navigate(
                        `/tasks/${task.id}/edit`
                        )}
                  className="week-task"
                  style={{
                    background:
                      task.tagColor ||
                      "#ddd",
                  }}
                >
                  <div>
                    {task.title}
                  </div>

                  <small>
                    {
                      task.startTime
                    }
                  </small>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}