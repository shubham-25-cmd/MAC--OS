import React, { useState, useEffect } from "react";

const Datetime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  const day = now.getDate();
  const month = now.toLocaleString("en-US", { month: "short" });
  const weekday = now.toLocaleString("en-US", { weekday: "short" });

  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const formattedDateTime = `${weekday} ${day} ${month} ${hours}:${minutes} ${ampm}`;

  return <div>{formattedDateTime}</div>;
};

export default Datetime;
