const employees = [
  { name: "Ali", department: "development" },
  { name: "Leyla", department: "hr" },
  { name: "Ramin", department: "development" },
  { name: "Aysel", department: "design" },
  { name: "Elvin", department: "technical" },
  { name: "Nigar", department: "development" },
  { name: "Murad", department: "finance" },
  { name: "Turan", department: "technical" },
  { name: "Sevinc", department: "development" },
  { name: "Orxan", department: "design" }
];

const development = employees.filter(emp => emp.department === "development");
console.log(development);
