import { CircleCheckBig, CircleX, TriangleAlert, X } from "lucide-react";
import { useState, type ReactElement } from "react";
import { createPortal } from "react-dom";
type notify = {
  status: "success" | "error" | "warning";
  message: string;
  dismissible?: boolean;
};
const Notification = (props: notify) => {
  const notifyWrapper = document.getElementById("notifications");
  let style: string = "";
  let icon: ReactElement = <></>;
  const [showDiv, setShowDiv] = useState(true);
  setTimeout(() => {
    setShowDiv(false);
  }, 3000);
  switch (props.status.toLowerCase()) {
    case "success": {
      style = "text-green-500 border-green-600";
      icon = <CircleCheckBig className={style} size={44} />;
      break;
    }
    case "error": {
      style = "text-red-500 border-red-600";
      icon = <CircleX className={style} size={44} />;
      break;
    }
    case "warning": {
      style = "text-yellow-500 border-yellow-600";
      icon = <TriangleAlert className={style} size={44} />;
      break;
    }
    default: {
      style = "";
    }
  }
  const onCloseNotification = () => {
    setShowDiv(false);
  };
  return (
    <>
      {createPortal(
        <div
          id="notify-wrapper"
          className={`transition-opacity duration-[1000ms] ease-in-out ${
            showDiv ? "opacity-100" : "opacity-0"
          } w-fit min-w-[200px] bg-amber-50 h-fit  min-h-[60px] flex border-b-5 ${style} ml-auto`}
        >
          <div
            id="type-icon"
            className={`w-[60px] justify-center flex items-center`}
          >
            {icon}
          </div>
          <div
            id="message"
            className={`px-2 mx-auto justify-center flex items-center font-bold ${style}`}
          >
            {props.message}
          </div>
          {props.dismissible && (
            <div className="p-1">
              <button className="cursor-pointer" onClick={onCloseNotification}>
                <X size={20} />
              </button>
            </div>
          )}
        </div>,
        notifyWrapper!
      )}
    </>
  );
};
export default Notification;
