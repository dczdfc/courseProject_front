import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import api from "../api/axios";
import "./CreateTaskPage.css";

type Tag = {
  id: number;
  name: string;
  color: string;
};

export default function EditTaskPage() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [title, setTitle] =
    useState("");

  const [taskDescription,
    setTaskDescription] =
    useState("");

  const [taskDate,
    setTaskDate] =
    useState("");

  const [startTime,
    setStartTime] =
    useState("");

  const [endTime,
    setEndTime] =
    useState("");

  const [tagId,
    setTagId] =
    useState<number>(1);

  const [tags,
    setTags] =
    useState<Tag[]>([]);

  useEffect(() => {
    loadTags();
    loadTask();
  }, []);

  async function loadTags() {
    const res =
      await api.get("/tasktags");

    setTags(res.data);
  }

  async function loadTask() {
    const res =
      await api.get(`/tasks/${id}`);

    const task = res.data;

    setTitle(task.title);

    setTaskDescription(
      task.taskDescription
    );

    setTaskDate(
      task.taskDate
        .split("T")[0]
    );

    setStartTime(
      task.startTime
    );

    setEndTime(
      task.endTime
    );

    setTagId(
      task.tagId
    );
  }

  async function handleSave(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      await api.put(
        `/tasks/${id}`,
        {
          title,
          taskDescription,
          taskDate,
          startTime,
          endTime,
          tagId,
        }
      );

      navigate(-1);
    } catch (err) {
      console.log(err);
    }
  }

  async function handleDelete() {
    const confirmDelete =
      confirm(
        "Удалить задачу?"
      );

    if (!confirmDelete)
      return;

    try {
      await api.delete(
        `/tasks/${id}`
      );

      navigate(-1);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="create-task-page">
      <form
        className="create-task-form"
        onSubmit={
          handleSave
        }
      >
        <h1>
          Редактировать задачу
        </h1>

        <input
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <textarea
          value={
            taskDescription
          }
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
                e.target.value
              )
            }
          />

          <input
            type="time"
            value={endTime}
            onChange={(e) =>
              setEndTime(
                e.target.value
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
          {tags.map(
            (tag) => (
              <option
                key={
                  tag.id
                }
                value={
                  tag.id
                }
              >
                {tag.name}
              </option>
            )
          )}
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
          >
            сохранить
          </button>

          <button
            type="button"
            onClick={
              handleDelete
            }
          >
            удалить
          </button>
        </div>
      </form>
    </div>
  );
}