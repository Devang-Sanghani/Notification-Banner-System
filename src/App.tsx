import "./App.css";
import Notification from "./ui/Notifications";

function App() {
  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-4xl font-bold">Refresh to see Notification</h1>
      </div>
      <Notification status="error" message="not-found" dismissible={true} />
      <Notification status="success" message="Successfully Logged user-in" />
      <Notification
        status="warning"
        message="Are you Sure!!"
        dismissible={true}
      />
    </>
  );
}

export default App;
