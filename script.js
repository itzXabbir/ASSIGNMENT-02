//Problem-1 start

function matchWinner(teamAGoals, teamBGoals) {
  // Write your code here…

  // if (
  //   (teamAGoals === undefined || teamBGoals === null) &&
  //   (teamAGoals === null || teamBGoals === undefined)
  // ) {
  //   return "Invalid";
  // }
  if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
    return "Invalid";
  }
  if (teamAGoals > teamBGoals) {
    return "Team A Won";
  } else if (teamAGoals < teamBGoals) {
    return "Team B Won";
  } else if (teamAGoals === teamBGoals) {
    return "Draw";
  }
}

//Problem-2 start

function isElevatorSafe(weights) {
  // Write your code here
  if (!Array.isArray(weights)) {
    return "Invalid";
  }

  let sum = 0;
  for (let i = 0; i < weights.length; i++) {
    sum = sum + weights[i];
  }
  if (sum <= 400) {
    return true;
  } else {
    return false;
  }
}

//Problem-3 start

function calculateAiCost(tokensUsed) {
  // Write your code here.
  if (typeof tokensUsed !== "number" || tokensUsed < 0) {
    return "Invalid";
  }

  if (tokensUsed > 500) {
    let cost = Math.floor((tokensUsed - 500) / 100) * 5;
    return cost;
  } else {
    return 0;
  }
}

//Problem-4 start

let restaurantArray = [
  { name: "Chillox", rating: 4.5 },
  { name: "Sultan's Dine", rating: 4.8 },
  { name: "KFC", rating: 4.2 },
  { name: "Pizza Hut", rating: 4.6 },
];

function topRatedRestaurant(restaurants) {
  // Write your code here
  if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid";
  }
  let highestRestaurants = restaurants[0];
  for (let i = 1; i < restaurants.length; i++) {
    if (restaurants[i].rating > highestRestaurants.rating) {
      highestRestaurants = restaurants[i];
    }
  }
  return highestRestaurants.name.toUpperCase();
}

//Problem-5 start

function averageResponseTime(times) {
  if (
    !Array.isArray(times) ||
    times.length === 0 ||
    !times.every((item) => typeof item === "number")
  ) {
    return "Invalid";
  }

  let total = 0;
  for (let i = 0; i < times.length; i++) {
    total = total + times[i];
  }
  // i should start at 0 and '<=' is not needed. just '<' is a good practice
  let result = total / times.length;
  return result;
}
