import React from "react";
import { BpkCode } from "@skyscanner/backpack-web/bpk-component-code";
import BpkButton from "@skyscanner/backpack-web/bpk-component-button";
import BpkText from "@skyscanner/backpack-web/bpk-component-text";
import BpkCalendar, {
  CALENDAR_SELECTION_TYPE,
} from "@skyscanner/backpack-web/bpk-component-calendar";

import { cssModules } from "@skyscanner/backpack-web/bpk-react-utils";

import STYLES from "./App.scss";

const getClassName = cssModules(STYLES);
const CALENDAR_ID = "calendar";
const DEFAULT_SELECTION = {
  type: CALENDAR_SELECTION_TYPE.single,
  date: null,
};
const EMPTY_SELECTION_LABEL = "No date selected";
const PAGE_TITLE = "Flight Reschedule";
const PAGE_DESCRIPTION = "Select a departure date using the calendar below.";
const ACTION_LABEL = "Continues to booking";

const daysOfWeek = [
  { name: "Sunday", nameAbbr: "Sun", index: 0, isWeekend: true },
  { name: "Monday", nameAbbr: "Mon", index: 1, isWeekend: false },
  { name: "Tuesday", nameAbbr: "Tue", index: 2, isWeekend: false },
  { name: "Wednesday", nameAbbr: "Wed", index: 3, isWeekend: false },
  { name: "Thursday", nameAbbr: "Thu", index: 4, isWeekend: false },
  { name: "Friday", nameAbbr: "Fri", index: 5, isWeekend: false },
  { name: "Saturday", nameAbbr: "Sat", index: 6, isWeekend: true },
];

const formatDateFull = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

const formatMonth = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(date);

const CalendarPanel = ({ selectionConfiguration, onDateSelect }) => (
  <div className={getClassName("App__calendar")}>
    <BpkCalendar
      id={CALENDAR_ID}
      onDateSelect={onDateSelect}
      formatMonth={formatMonth}
      formatDateFull={formatDateFull}
      daysOfWeek={daysOfWeek}
      weekStartsOn={1}
      changeMonthLabel="Change month"
      nextMonthLabel="Next month"
      previousMonthLabel="Previous month"
      selectionConfiguration={selectionConfiguration}
    />
  </div>
);

const App = () => {
  const [selectionConfiguration, setSelectionConfiguration] =
    React.useState(DEFAULT_SELECTION);

  const handleDateSelect = (date) => {
    setSelectionConfiguration({
      type: CALENDAR_SELECTION_TYPE.single,
      date,
    });
  };

  const selectedDateText = selectionConfiguration.date
    ? formatDateFull(selectionConfiguration.date)
    : EMPTY_SELECTION_LABEL;

  return (
    <div className={getClassName("App")}>
      <header className={getClassName("App__header")}>
        <div className={getClassName("App__header-inner")}>
          <BpkText
            tagName="h1"
            textStyle="xxl"
            className={getClassName("App__heading")}
          >
            {PAGE_TITLE}
          </BpkText>
        </div>
      </header>
      <main className={getClassName("App__main")}>
        <BpkText tagName="p" className={getClassName("App__text")}>
          {PAGE_DESCRIPTION}
        </BpkText>
        <BpkText tagName="p" className={getClassName("App__text")}>
          Selected date: <BpkCode>{selectedDateText}</BpkCode>
        </BpkText>
        <CalendarPanel
          selectionConfiguration={selectionConfiguration}
          onDateSelect={handleDateSelect}
        />
        <BpkButton onClick={() => alert("It works!")}>{ACTION_LABEL}</BpkButton>
      </main>
    </div>
  );
};

export default App;
