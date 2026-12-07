interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdikariim Abdiaziiz Mohamed",
  location: "Nairobi, Kenya",
  goals: [
    "Master full-stack software engineering",
    "Build scalable web and mobile applications",
    "Contribute to real-world collaborative projects",
  ],
  githubUrl: "https://github.com/abdikariimabdiaziiz91-stack",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my main goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
