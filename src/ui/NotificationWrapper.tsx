import type { notify } from "../types/type";
import Notification from "./Notifications";

const NotificationWrapper = (props: {
  notifications: notify[];
  onCloseHandler: (notifyId: string) => void;
}) => {
  return (
    <>
      {props.notifications.map((notifi) => {
        return (
          <div key={notifi.id}>
            <Notification
              onCloseBtnClick={props.onCloseHandler}
              notify={{
                id: notifi.id,
                status: notifi.status,
                message: notifi.message,
                dismissible: notifi.dismissible,
              }}
            />
          </div>
        );
      })}
    </>
  );
};
export default NotificationWrapper;
