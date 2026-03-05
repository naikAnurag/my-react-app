import { useCounter } from "../hooks/useCounter";

export const Counter = () => {
  const { count, increment, decrement, reset } = useCounter(10);

  // 1. Defined shared styles in a variable (Common in small components)
  const btnStyle =
    "px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-90 transition-all font-semibold shadow-md";

  // 2. Logic-based color selection
  const getCountColor = () => {
    if (count > 0) return "text-green-500";
    if (count < 0) return "text-red-500";
    return "text-slate-800";
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 min-h-[200px]">
      <div
        className={`text-8xl font-black transition-colors duration-300 ${getCountColor()}`}
      >
        {count}
      </div>

      <div className="flex items-center gap-6">
        <button className={btnStyle} onClick={decrement}>
          Decrement
        </button>
        <button className={btnStyle} onClick={reset}>
          Reset
        </button>
        <button className={btnStyle} onClick={increment}>
          Increment
        </button>
      </div>
    </div>
  );
};
