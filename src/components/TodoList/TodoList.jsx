import { Grid } from "../Grid/Grid";
import TodoListItem from "../TodoListItem/TodoListItem";

export default function TodoList({ data, onDelete, onEditTodo }) {
  return (
    <Grid>
      {data.map((todo, index) => (
        <TodoListItem
          onDelete={onDelete}
          key={todo.id}
          todo={todo}
          index={index}
          onEditTodo={() => onEditTodo(todo)}
        />
      ))}
    </Grid>
  );
}
