import { nanoid } from "nanoid";
import Form from "../Form/Form";
import { useState } from "react";
import TodoList from "../TodoList/TodoList";
import EditForm from "../EditForm/EditForm";
import { Notify } from "notiflix";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTodo, setCurrentTodo] = useState({});

  const addTodo = (value) => {
    if (fintTodo(value)) return;
    const todo = {
      id: nanoid(),
      text: value,
    };
    setTodos([...todos, todo]);
  };

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  const handleEditeTodo = (todo) => {
    setIsEditing(!isEditing);
    setCurrentTodo({ ...todo });
  };

  const handleCancelUpdate = () => {
    setIsEditing(!isEditing);
    setCurrentTodo({});
  };

  const handleUpdateTodo = (value) => {
    if (fintTodo(value)) return;
    setTodos(
      todos.map((todo) =>
        todo.id === currentTodo.id ? { ...currentTodo, text: value } : todo,
      ),
    );
    handleCancelUpdate();
  };
  const fintTodo = (text) => {
    const isTodoExist = todos.find(
      (todo) => todo.text.toLowerCase() === text.toLowerCase(),
    );
    if (isTodoExist) {
      Notify.info(`todo ${text} is already created`);
    }

    return isTodoExist;
  };
  return (
    <>
      {isEditing ? (
        <EditForm
          updateTodo={handleUpdateTodo}
          cancelUpdate={handleCancelUpdate}
          defaultValue={currentTodo.text}
        />
      ) : (
        <Form onSubmit={addTodo} />
      )}
      <TodoList
        data={todos}
        onDelete={deleteTodo}
        onEditTodo={handleEditeTodo}
      />
    </>
  );
}
