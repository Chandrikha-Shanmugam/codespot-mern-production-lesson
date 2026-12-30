import { useEffect, useState } from "react";
import socket from "../services/socket";

function Notifications() {
  const [latest, setLatest] = useState("");

  useEffect(() => {
    const show = (data) => setLatest(data.message);
    socket.on("notification", show);
    return () => socket.off("notification", show);
  }, []);

  return latest ? <p className="note">{latest}</p> : null;
}

export default Notifications;
