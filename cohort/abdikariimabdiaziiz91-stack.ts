interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdikariim Abdiaziiz Mohamed",
  location: "Kenya",
  goals: [
    "Master full-stack software engineering",
    "Build scalable web and mobile applications",
    "Collaborate effectively using Git and GitHub",
  ],
  githubUrl: "https://github.com/abdikariimabdiaziiz91-stack",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
}

console.log(introduce(member));
