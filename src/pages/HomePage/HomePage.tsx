import { observer } from "mobx-react-lite";
import authStore from "@/stores/auth.store";

const HomePage = observer(() => {
  return (
    <div className="p-12">
      <h1 className="text-4xl font-bold">Chat App</h1>

      {authStore.user && (
        <div>
          Привет,
          {authStore.user.userName}
        </div>
      )}
    </div>
  );
});

export default (HomePage);
