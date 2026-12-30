export const NAV_GROUPS = [
  {
    heading: null,
    items: [{ key: "combined-dashboard", label: "Combined Dashboard" }],
  },
  {
    heading: "MANAGE",
    items: [
      { key: "students", label: "Students" },
      { key: "companies", label: "Companies" },
    ],
  },
  {
    heading: "RECORDS",
    items: [
      { key: "attendance", label: "Attendance" },
      { key: "student-history", label: "History" },
    ],
  },
  {
    heading: "SETUP",
    items: [{ key: "holidays", label: "Holidays" }],
  },
];

export const NAV = NAV_GROUPS.flatMap((group) => group.items);
