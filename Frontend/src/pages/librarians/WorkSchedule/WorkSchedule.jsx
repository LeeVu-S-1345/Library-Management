import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import LibrarianLayout from "../../../layout/librarians/LibrarianLayout";
import "./WorkSchedule.css";

const MOCK_SCHEDULE = [
  { day: "Monday", room: "A1", time: "08:00 - 12:00" },
  { day: "Wednesday", room: "B2", time: "13:00 - 17:00" },
  { day: "Friday", room: "A1", time: "08:00 - 12:00" },
];

const getDayName = (date) =>
  date.toLocaleDateString("en-US", { weekday: "long" });

export default function WorkSchedule() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const selectedDay = getDayName(selectedDate);

  const dailySchedule = MOCK_SCHEDULE.filter(
    (s) => s.day === selectedDay
  );

  return (
    <LibrarianLayout>
      <div className="work-schedule-page">
        {/* HEADER */}
        <div className="page-header">
          <h2>Work Schedule</h2>
          <p>View your assigned rooms and working time</p>
        </div>

        <div className="schedule-layout">
          {/* CALENDAR CARD */}
          <div className="card calendar-card">
            <h3>Calendar</h3>
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileClassName={({ date }) =>
                MOCK_SCHEDULE.some(
                  (s) => s.day === getDayName(date)
                )
                  ? "has-schedule"
                  : null
              }
            />
          </div>

          {/* SCHEDULE CARD */}
          <div className="card schedule-card">
            <h3>
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </h3>

            {dailySchedule.length > 0 ? (
              <ul className="schedule-list">
                {dailySchedule.map((item, index) => (
                  <li key={index} className="schedule-item">
                    <div className="room-badge">
                      Room {item.room}
                    </div>
                    <div className="time-text">
                      {item.time}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-schedule">
                No schedule for this day
              </div>
            )}
          </div>
        </div>
      </div>
    </LibrarianLayout>
  );
}
