const opportunities = [
  {title:"Junior IT Support Assistant",org:"Example Technology Partner",type:"Internship",location:"Hybrid · Kenya",skills:"IT support, troubleshooting, communication",description:"A sample entry-level opportunity to build practical IT support experience."},
  {title:"Community Data Assistant",org:"Example Community Organisation",type:"Job",location:"Garissa · Kenya",skills:"Excel, data entry, attention to detail",description:"A sample role supporting accurate community programme records."},
  {title:"Digital Skills Learning Programme",org:"Example Training Hub",type:"Training",location:"Online",skills:"Digital literacy, teamwork, problem solving",description:"A sample learning pathway for strengthening workplace digital skills."},
  {title:"Web Development Trainee",org:"Example Innovation Studio",type:"Internship",location:"Remote",skills:"HTML, CSS, JavaScript, GitHub",description:"A sample placement to practise building and sharing web projects."},
  {title:"Administrative Assistant",org:"Example Social Enterprise",type:"Job",location:"Nairobi · Kenya",skills:"Office tools, organisation, communication",description:"A sample opportunity for candidates with administration experience."},
  {title:"Career Readiness Mentoring",org:"Example Professional Network",type:"Training",location:"Online",skills:"CV writing, interview preparation, networking",description:"A sample mentorship programme to help participants prepare for work."}
];

const list = document.getElementById("opportunityList");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");

function renderOpportunities() {
  const term = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const filtered = opportunities.filter(item => {
    const matchesTerm = [item.title,item.org,item.skills,item.location].join(" ").toLowerCase().includes(term);
    return matchesTerm && (type === "all" || item.type === type);
  });
  list.innerHTML = "";
  if (!filtered.length) {
    list.innerHTML = '<p class="muted">No sample opportunities match your search. Try another keyword or filter.</p>';
    return;
  }
  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "job-card";
    const tag = document.createElement("span"); tag.className = "job-tag"; tag.textContent = item.type;
    const title = document.createElement("h3"); title.textContent = item.title;
    const org = document.createElement("p"); org.className = "org"; org.textContent = item.org;
    const location = document.createElement("p"); location.textContent = item.location;
    const description = document.createElement("p"); description.textContent = item.description;
    const skills = document.createElement("p"); skills.textContent = "Skills: " + item.skills;
    const note = document.createElement("p"); note.textContent = "Illustrative listing · Verify before applying";
    card.append(tag,title,org,location,description,skills,note);
    list.appendChild(card);
  });
}
searchInput.addEventListener("input", renderOpportunities);
typeFilter.addEventListener("change", renderOpportunities);
renderOpportunities();

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  try {
    localStorage.setItem("rtc-demo-profile", JSON.stringify(data));
    document.getElementById("formMessage").textContent = "Your demo profile has been saved in this browser.";
  } catch {
    document.getElementById("formMessage").textContent = "This browser could not save the demo profile. You can still explore the prototype.";
  }
});
