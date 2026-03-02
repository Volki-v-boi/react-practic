import { MdOutlineCancel } from "react-icons/md";
import { RiSaveLine } from "react-icons/ri";
import style from "./EditForm.module.css";

export default function EditForm({ updateTodo, cancelUpdate, defaultValue }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const { value } = e.target.elements.text;
    updateTodo(value);
  };

  return (
    <form className={style.form} onSubmit={handleSubmit}>
      <button className={style.submitButton} type="submit">
        <RiSaveLine color="green" size="16px" />
      </button>

      <button
        className={style.editButton}
        type="button"
        onClick={() => cancelUpdate()}
      >
        <MdOutlineCancel color="red" size="16px" />
      </button>

      <input
        className={style.input}
        placeholder="What do you want to write?"
        name="text"
        required
        defaultValue={defaultValue}
        autoFocus
      />
    </form>
  );
}
