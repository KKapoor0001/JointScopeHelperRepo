const exercisesByWeek = {
  week1: [
    {
      name: "Quad Set",
      reps: 10,
      video: "https://youtu.be/5TUK4uT2nnw"
    },
    {
      name: "Heel Slides",
      reps: 12,
      video: "https://youtu.be/A7fcobCVppc"
    }
  ],
  week2: [
    {
      name: "Straight Leg Raise",
      reps: 12,
      video: "https://youtu.be/U4L_6JEv9Jg"
    },
    {
      name: "Mini Squats",
      reps: 10,
      video: "https://youtu.be/0YAFlev6AYg"
    }
  ],
  week3: [
    {
      name: "Seated Knee Extension",
      reps: 15,
      video: "https://youtu.be/VuJZ6dqMf8M"
    },
    {
      name: "Step-Ups",
      reps: 10,
      video: "https://youtu.be/wfhXnLILqdk"
    }
  ]
};

// TEMP: simulate week (later this comes from recovery test)
const assignedWeek = 2;

function getExercises(week) {
  const exercises = [];
  for (let i = 1; i <= week; i++) {
    exercises.push(...exercisesByWeek[`week${i}`]);
  }
  return exercises;
}

const exerciseList = document.getElementById("exercise-list");
const exercises = getExercises(assignedWeek);

exercises.forEach(ex => {
  const card = document.createElement("div");
  card.className = "exercise-card";

  card.innerHTML = `
    <h3>${ex.name}</h3>
    <p>Reps: ${ex.reps}</p>
    <a href="${ex.video}" target="_blank">Watch Video</a>
  `;

  exerciseList.appendChild(card);
});
