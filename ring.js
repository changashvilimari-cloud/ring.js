// My information
const beginnerName = "Mariam";
const birthYear = 2007;
let isActive = true;
let rank = "Beginner";
let completedQuests = 3;
const mentorNote = "Good work! Keep learning and improving.";

// Print the information
console.log(beginnerName);
console.log(birthYear);
console.log(isActive);
console.log(rank);
console.log(completedQuests);

// Calculate age
const currentYear = 2026;
const age = currentYear - birthYear;

// Full ring information
console.log(`
Full Ring Information:
Name: ${beginnerName}
Birth Year: ${birthYear}
Active: ${isActive}
Rank: ${rank}
Completed Quests: ${completedQuests}
Age: ${age}
Mentor Note: ${mentorNote}
`);

// Check data types
console.log(typeof beginnerName);
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rank);
console.log(typeof completedQuests);

// Change rank and quests
rank = "Master";
completedQuests = 10;

// Print the full ring again
console.log(`
Updated Ring Information:
Name: ${beginnerName}
Birth Year: ${birthYear}
Active: ${isActive}
Rank: ${rank}
Completed Quests: ${completedQuests}
Age: ${age}
Mentor Note: ${mentorNote}
`);

// Short format
console.log(`
Short:
${beginnerName} | Rank: ${rank} | Quests: ${completedQuests}
`);

// One-line format for chat
console.log(`${beginnerName} · ${rank} · ${completedQuests} quests · Active: ${isActive}`);

