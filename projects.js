const details={
scam:{category:"Capstone · School project",title:"Scam or Safe",description:"A 2D educational game for Windows PC developed with Unity 6 LTS to help older Filipino adults recognize online scams. It uses Tagalog/Taglish scenarios through simulated phone notifications, messages, and emails.",tags:["Unity 6 LTS","Windows PC","20 cases","5 offline chapters"],extra:"<p><b>Known project details</b></p><ul><li>Interactive phone-simulation interface.</li><li>20 portrait-oriented cases.</li><li>Five offline chapters.</li><li>Minigames were part of the planned gameplay.</li></ul>"},
chatbot:{
  category:"AI & API integration · Work project",
  title:"AI-Powered CLI Chatbot",
  description:"At my previous job, I built and ran a working chatbot prototype that integrated the Anthropic Claude API and OpenAI ChatGPT API. The chatbot sent user prompts to an AI model through its API and displayed the generated responses in the terminal. I also worked with Microsoft Azure as part of the development environment.",
  tags:["Anthropic Claude API","OpenAI ChatGPT API","Microsoft Azure","Command line"],
  extra:"<h4>Key skills</h4><ul><li>AI API integration and request-response handling</li><li>Command-line application development</li><li>Working with Microsoft Azure in a development environment</li></ul>"
},
arena:{category:"Game development · School project",title:"Arena of Atoms",description:"A platform-fighting game inspired by Super Smash Bros. and Brawlhalla. As Lead Programmer, I developed core gameplay mechanics and tested and debugged gameplay systems.",tags:["Unity","Lead Programmer","Elemental abilities","Damage & knockback"],extra:"<p><b>Known gameplay details</b></p><ul><li>Characters/elements include Viper, Carbon, H₂O, and Iron.</li><li>Abilities are inspired by periodic-table elements.</li><li>Includes damage, knockback, and three-stock gameplay.</li></ul>"},
prone:{category:"Web development · School project",title:"ProneHub",description:"I worked as Backend Developer on ProneHub. I built application logic, managed Firebase database structures and data operations, and used GitHub for team collaboration.",tags:["Backend Developer","Firebase","GitHub"],extra:"",url:"https://pronehub-be76b.web.app"},
aswang:{category:"Game development · School project",title:"Outrun the Aswang",description:"I worked as a game developer and programmer on a mobile fitness app that tracks walking and running through gameplay inspired by Filipino folklore. I used GitHub for version control and team collaboration.",tags:["Mobile fitness","Filipino folklore","GitHub"],extra:""},
leads:{
  category:"Desktop application · Work project",
  title:"Business Lead Finder Pro",
  description:"I built this Python desktop application at my previous job to find business leads by keyword and location. It uses Google Places for business data and exports results to an Excel workbook.",
  tags:["Python","CustomTkinter","Google Places API","openpyxl"],
  extra:"<ul><li>Loads 1,642 Philippine location records for location selection.</li><li>Exports business names, addresses, phone numbers, and websites to an Excel workbook with a summary sheet.</li><li>Skips duplicate entries using Google Place IDs.</li><li>An existing sample workbook contains 3,520 data rows.</li></ul>"
},
rfid:{
  category:"Systems development · School project",
  title:"RFID-EALS",
  description:"The RFID School Entrance and Attendance Logging System pairs an ESP32 RFID reader with a web app for recording and reviewing school attendance. I worked on development and deployment, as well as testing and debugging.",
  tags:["React","Node.js","Express","MySQL","ESP32","MFRC522"],
  extra:"<ul><li>Dashboard for reviewing attendance logs and reports.</li><li>Pages for managing students and RFID cards.</li><li>ESP32 firmware for reading RFID cards.</li></ul>",
  url:"https://frontend-pied-theta-b49489eb4d.vercel.app/dashboard"
},
his:{category:"Systems development · School project",title:"Hospital Information System",description:"A hospital information-system project.",tags:["Information system","Academic project"],extra:""}
};

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

for (const filter of filters) {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    for (const button of filters) {
      button.classList.toggle("active", button === filter);
      button.setAttribute("aria-pressed", String(button === filter));
    }
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
    }
  });
}

const dialog = document.getElementById("projectDialog");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalExtra = document.getElementById("modalExtra");
const modalActions = document.getElementById("modalActions");

for (const button of document.querySelectorAll("[data-project]")) {
  button.addEventListener("click", () => {
    const project = details[button.dataset.project];
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalTags.replaceChildren(...project.tags.map(name => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = name;
      return tag;
    }));
    modalExtra.innerHTML = project.extra;
    modalActions.replaceChildren();
    if (project.url) {
      const link = document.createElement("a");
      link.href = project.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = button.parentElement.querySelector("a").textContent;
      modalActions.append(link);
    }
    dialog.showModal();
  });
}

document.getElementById("close").addEventListener("click", () => dialog.close());
