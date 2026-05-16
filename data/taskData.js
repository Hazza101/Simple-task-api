let id = 0;

function getNextId() {
  return id++;
}

const tasks = [
  {
    id: getNextId(),
    title: "Clean room",
    description: "Pick up dirty clothes, dust surfaces and vacuum floor.",
    status: false,
    created_at: new Date("2025-10-10"),
  },
  {
    id: getNextId(),
    title: "Go to the shops",
    description: "Buy tomatoes, cucumber, cheese and bread.",
    status: true,
    created_at: new Date("2025-10-06"),
  },
];

module.exports = {
  tasks,
  getNextId,
};
