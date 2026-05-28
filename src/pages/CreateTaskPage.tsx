import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./CreateTaskPage.css";

type Tag = {
  id: number;
  name: string;
  color: string;
};

export default function CreateTaskPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [taskDescription, setTaskDescription] =
    useState("");

  const [taskDate, setTaskDate] = useState("");
  const [startTime, setStartTime] =
    useState("09:00:00");

  const [endTime, setEndTime] =
    useState("10:00:00");
    const [repeatType, setRepeatType] =
    useState("0");

    const [repeatMask, setRepeatMask] =
    useState<number>(0);
    const [Status, setStatus] =
    useState<number>(0);
    

  const [tagId, setTagId] =
    useState<number>(1);

  const [tags, setTags] =
    useState<Tag[]>([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    loadTags();

    const today =
      new Date().toISOString().split("T")[0];

    setTaskDate(today);
  }, []);

  async function loadTags() {
    try {
      const res =
        await api.get("/tasktags");

      setTags(res.data);

      if (res.data.length > 0) {
        setTagId(res.data[0].id);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      await api.post("/tasks", {
        tagId,
        title,
        taskDescription,
        taskDate,
        startTime,
        endTime,
        repeatType,
        repeatMask,
        Status
      });

      navigate(-1);
    } catch (err) {
      console.log(err);
      alert(title);
      
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="create-task-page">
      <form
        className="create-task-form"
        onSubmit={handleSubmit}
      >
        <h1>Новая задача</h1>

        <input
          placeholder="Название"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          required
        />

        <textarea
          placeholder="Описание"
          value={taskDescription}
          onChange={(e) =>
            setTaskDescription(
              e.target.value
            )
          }
        />

        <input
          type="date"
          value={taskDate}
          onChange={(e) =>
            setTaskDate(
              e.target.value
            )
          }
        />

        <div className="time-row">
          <input
            type="time"
            value={startTime}
            onChange={(e) =>
              setStartTime(
                e.target.value + ":00"
              )
            }
          />

          <input
            type="time"
            value={endTime}
            onChange={(e) =>
              setEndTime(
                e.target.value + ":00"
              )
            }
          />
        </div>

        <select
          value={tagId}
          onChange={(e) =>
            setTagId(
              Number(
                e.target.value
              )
            )
          }
        >
          {tags.map((tag) => (
            <option
              key={tag.id}
              value={tag.id}
            >
              {tag.name}
            </option>
          ))}
        </select>

        <div className="buttons">
          <button
            type="button"
            onClick={() =>
              navigate(-1)
            }
          >
            отмена
          </button>

          <button
            type="submit"
            disabled={loading}
          >
            создать
          </button>
        </div>
      </form>
    </div>
  );
}