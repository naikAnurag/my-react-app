import { useState, useReducer } from "react";

interface Todo {
  id: number;
  text: string;
  status: "Completed" | "Pending";
}

type TodoAction =
  | { type: "TOGGLE"; payload: number }
  | { type: "DELETE"; payload: number }
  | { type: "ADD"; payload: string };

const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case "TOGGLE":
      return state.map((item) =>
        item.id === action.payload
          ? {
              ...item,
              status: item.status === "Completed" ? "Pending" : "Completed",
            }
          : item,
      );

    case "DELETE":
      return state.filter((item) => item.id !== action.payload);

    case "ADD": {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        status: "Pending",
      };
      return [...state, newTodo];
    }

    default:
      return state;
  }
};

export const TodoList = () => {
  const [task, dispatch] = useReducer(todoReducer, [
    { id: 1, text: "Learn React.", status: "Completed" },
    { id: 2, text: "Build Projects.", status: "Pending" },
    { id: 3, text: "Get A Job.", status: "Pending" },
  ]);

  const [value, setValue] = useState<string>("");

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-slate-900 rounded-xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">My Roadmap</h2>
      <div className="flex justify-center items-center p-4 gap-3 bg-slate-800 rounded-lg mb-6">
        <input
          value={value} // Controlled component
          onChange={(e) => setValue(e.target.value)}
          placeholder="Next goal..."
          className="bg-slate-700 text-white p-2 rounded-md outline-none focus:ring-2 focus:ring-emerald-500 flex-1"
        />
        <button
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-bold transition-colors"
          onClick={() => {
            if (value.trim()) {
              // Check for empty text
              dispatch({ type: "ADD", payload: value });
              setValue(""); // Clear the input
            }
          }}
        >
          Add
        </button>
      </div>
      <ul className="space-y-4">
        {task.map((item) => (
          <li
            key={item.id}
            className={`flex items-center justify-between p-4 rounded-lg transition-all ${
              item.status === "Completed"
                ? "bg-emerald-900/30 border border-emerald-500"
                : "bg-slate-800 border border-slate-700"
            }`}
          >
            <span
              className={`text-lg ${item.status === "Completed" ? "text-emerald-400 line-through" : "text-slate-200"}`}
            >
              {item.text}
            </span>

            <input
              type="checkbox"
              checked={item.status === "Completed"}
              onChange={() => dispatch({ type: "TOGGLE", payload: item.id })}
              className="w-5 h-5 cursor-pointer accent-emerald-500"
            />
            <button
              className="hover:text-red-500"
              onClick={() => dispatch({ type: "DELETE", payload: item.id })}
            >
              Delet
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
