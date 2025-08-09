import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const Event = [
    { day: 1, hour: 17, min: 0, sec: 0 },
    { day: 2, hour: 2, min: 37, sec: 0 },
    { day: 6, hour: 14, min: 54, sec: 0 },
  ];

  const [countdown, setCountdown] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  // Get the next upcoming event as Date object
  const getNextEventDate = () => {
    const now = new Date();

    const upcomingDates = Event.map((event) => {
      const today = new Date();
      const eventDate = new Date(today);
      const currentDay = today.getDay();

      // Set the event's day of week
      let daysUntilEvent = event.day - currentDay;
      if (
        daysUntilEvent < 0 ||
        (daysUntilEvent === 0 &&
          (event.hour < now.getHours() ||
            (event.hour === now.getHours() && event.min < now.getMinutes()) ||
            (event.hour === now.getHours() &&
              event.min === now.getMinutes() &&
              event.sec <= now.getSeconds())))
      ) {
        daysUntilEvent += 7; // next week
      }

      eventDate.setDate(today.getDate() + daysUntilEvent);
      eventDate.setHours(event.hour, event.min, event.sec, 0);

      return eventDate;
    });

    // Return the closest upcoming event
    return upcomingDates.reduce((prev, curr) => (curr < prev ? curr : prev));
  };

  const formatTimeDiff = (difference: number) => {
    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const nextEvent = getNextEventDate();

      const diff = nextEvent.getTime() - now.getTime();

      setCurrentTime(now.toLocaleString());
      setCountdown(formatTimeDiff(diff));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Current Time:</Text>
      <Text style={{ fontSize: 16, marginBottom: 20 }}>{currentTime}</Text>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Countdown to next event:
      </Text>
      <Text style={{ fontSize: 20, color: "blue", marginTop: 10 }}>
        {countdown}
      </Text>
    </View>
  );
}
