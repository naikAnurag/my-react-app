import "../index.css";

interface UserCardProps {
  username: string;
  isAdmin: boolean;
  points: number;
}

export const UserProfile = ({ username, isAdmin, points }: UserCardProps) => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 m-4 bg-slate-800 text-white rounded-xl shadow-lg flex flex-col gap-2 w-72">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">{username}</h2>
        {isAdmin && (
          <span className="px-2 py-1 text-xs bg-amber-500 text-black rounded-full font-bold">
            ADMIN
          </span>
        )}
      </div>

      <p className="text-slate-400">
        Current Points:{" "}
        <span className="text-emerald-400 font-mono">{points}</span>
      </p>
    </div>
  );
};
