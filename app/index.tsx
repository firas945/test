import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  const Event = [
    { day: 1, hour: 17, min: 0, sec: 0 },
    { day: 2, hour: 2, min: 37, sec: 0 },
    { day: 6, hour: 14, min: 54, sec: 0 },
  ];

  const [countdown, setCountdown] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  const getNextEventDate = () => {
    const now = new Date();

    const upcomingDates = Event.map((event) => {
      const today = new Date();
      const eventDate = new Date(today);
      const currentDay = today.getDay();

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
        daysUntilEvent += 7;
      }

      eventDate.setDate(today.getDate() + daysUntilEvent);
      eventDate.setHours(event.hour, event.min, event.sec, 0);

      return eventDate;
    });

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
    <LinearGradient colors={["#6a11cb", "#2575fc"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Current Time</Text>
        <Text style={styles.time}>{currentTime}</Text>

        <Text style={styles.label}>Countdown to Next Event</Text>
        <Text style={styles.countdown}>{countdown}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  label: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 5,
    fontWeight: "600",
  },
  time: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 15,
  },
  countdown: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffd700",
    marginTop: 5,
  },
});
