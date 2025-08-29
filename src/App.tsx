import { useState } from "react";
import "./App.css";
import type { notify } from "./types/type";
import NotificationWrapper from "./ui/NotificationWrapper";

function App() {
  const [notifications, setNotifications] = useState<notify[]>([]);
  const [warningCounter, setWarningCounter] = useState(0);
  const [successCounter, setSuccessCounter] = useState(0);
  const [errorCounter, setErrorCounter] = useState(0);
  const onCloseBtnClick = (id: string) => {
    setNotifications((prev) => {
      return prev.filter((notific) => notific.id != id);
    });
  };
  const onAddWarning = () => {
    setNotifications((prev) => {
      const id = Math.random().toString();
      prev.push({
        id,
        status: "warning",
        message: "Are you sure??",
        dismissible: true,
      });
      setTimeout(() => {
        setNotifications((prev) => {
          return prev.filter((notific) => notific.id != id);
        });
      }, 3000);
      return prev;
    });
    setWarningCounter((prev) => prev + 1);
  };
  const onAddSuccess = () => {
    setNotifications((prev) => {
      const id = Math.random().toString();
      prev.push({
        id,
        status: "success",
        message: "Successfully Logged User-in",
        // dismissible: false,
      });
      setTimeout(() => {
        setNotifications((prev) => {
          return prev.filter((notific) => notific.id != id);
        });
      }, 3000);
      return prev;
    });
    setSuccessCounter((prev) => prev + 1);
  };
  const onAddError = () => {
    setNotifications((prev) => {
      const id = Math.random().toString();
      prev.push({
        id,
        status: "error",
        message: "Oops!! something went wrong",
        dismissible: true,
      });
      setTimeout(() => {
        setNotifications((prev) => {
          return prev.filter((notific) => notific.id != id);
        });
      }, 3000);
      return prev;
    });
    setErrorCounter((prev) => prev + 1);
  };
  return (
    <>
      <div className="flex items-center justify-center gap-3 absolute w-screen h-screen">
        <span className="flex items-center justify-center flex-col">
          <h1 className="text-4xl font-bold text-yellow-600 mb-3">
            {warningCounter}
          </h1>
          <button
            onClick={onAddWarning}
            className="border-2 p-2 border-yellow-600 bg-yellow-300"
          >
            add warning notification
          </button>
        </span>
        <span className="flex items-center justify-center flex-col">
          <h1 className="text-4xl font-bold text-green-600 mb-3">
            {successCounter}
          </h1>
          <button
            onClick={onAddSuccess}
            className="border-2 p-2 border-green-600 bg-green-300"
          >
            add success notification
          </button>
        </span>
        <span className="flex items-center justify-center flex-col">
          <h1 className="text-4xl font-bold text-red-600 mb-3">
            {errorCounter}
          </h1>
          <button
            onClick={onAddError}
            className="border-2 p-2 border-red-600 bg-red-300"
          >
            add error notification
          </button>
        </span>
      </div>
      <NotificationWrapper
        notifications={notifications}
        onCloseHandler={onCloseBtnClick}
      />
    </>
  );
}

export default App;
