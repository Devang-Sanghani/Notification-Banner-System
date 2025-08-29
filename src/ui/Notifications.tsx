import { CircleCheckBig, CircleX, TriangleAlert, X } from "lucide-react";
import { type ReactElement } from "react";
import type { notify } from "../types/type";

const Notification = (props: {
  notify: notify;
  onCloseBtnClick: (id: string) => void;
}) => {
  let style: string = "";
  let icon: ReactElement = <></>;
  switch (props.notify.status) {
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
  return (
    <>
      <div
        key={props.notify.id}
        id={props.notify.id.toString()}
        className={`relative  w-fit min-w-[200px] bg-amber-50 h-fit z-10 top-3 right-3 mb-2 min-h-[60px] flex border-b-5 ${style} ml-auto`}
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
          {props.notify.message}
        </div>
        {props.notify.dismissible && (
          <div className="p-1 z-20" id="test-id">
            <button
              className="cursor-pointer"
              onClick={() => props.onCloseBtnClick(props.notify.id)}
            >
              <X size={20} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};
export default Notification;
