
"use strict";

const gameList = [
  { name: "MECH ASSAULT", category: "Action", icon: "🤖", description: "Enter the futuristic mech arena.", color: "#28c8ff", playable: false },
  { name: "NEON RACER", category: "Racing", icon: "🏎️", description: "Race through glowing neon cities.", color: "#ff4fba" },
  { name: "SHADOW QUEST", category: "Adventure", icon: "🗡️", description: "Explore a mysterious fantasy world.", color: "#a77bff" },
  { name: "GALAXY DEFENDER", category: "Action", icon: "🚀", description: "Protect the galaxy from danger.", color: "#4aabff" },
  { name: "KINGDOM BUILDER", category: "Strategy", icon: "🏰", description: "Create and manage your kingdom.", color: "#ffb347" },
  { name: "DRIFT LEGENDS", category: "Racing", icon: "🏁", description: "Master the art of drifting.", color: "#ff704f" },
  { name: "LOST ISLAND", category: "Adventure", icon: "🏝️", description: "Discover an unexplored island.", color: "#46e6b1" },
  { name: "CYBER STRIKE", category: "Action", icon: "⚡", description: "Enter a high-tech challenge.", color: "#28c8ff" },
  { name: "SPACE EXPLORER", category: "Adventure", icon: "🪐", description: "Explore distant planets.", color: "#9e8bff" },
  { name: "TURBO CIRCUIT", category: "Racing", icon: "🏎️", description: "Compete on futuristic tracks.", color: "#ffb347" },
  { name: "TACTICAL MASTERS", category: "Strategy", icon: "♟️", description: "Plan your next move carefully.", color: "#8d9cff" },
  { name: "ROBOT RUMBLE", category: "Action", icon: "⚙️", description: "Test your robot-building skills.", color: "#46d8ff" },
  { name: "TREASURE TRAIL", category: "Adventure", icon: "💎", description: "Search for hidden treasures.", color: "#ffcf58" },
  { name: "MIDNIGHT DRIVE", category: "Racing", icon: "🌃", description: "Drive through a neon-lit city.", color: "#bd83ff" },
  { name: "CASTLE COMMAND", category: "Strategy", icon: "🛡️", description: "Build defenses and plan ahead.", color: "#64d8ff" },
  { name: "STAR VOYAGER", category: "Adventure", icon: "🌌", description: "Journey through the stars.", color: "#a77bff" },
  { name: "LASER ARENA", category: "Action", icon: "🔷", description: "Take on a futuristic arena.", color: "#28c8ff" },
  { name: "SPEED FORCE", category: "Racing", icon: "💨", description: "Race against the clock.", color: "#ff704f" },
  { name: "EMPIRE RISE", category: "Strategy", icon: "👑", description: "Build an empire from the ground up.", color: "#ffca68" },
  { name: "DUNGEON RUN", category: "Adventure", icon: "🧭", description: "Explore mysterious underground worlds.", color: "#a77bff" }
];

const gameGrid = document.getElementById("game-grid");
const searchInput = document.getElementById("game-search");
const filterButtons = document.getElementById("filter-buttons");
const modal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalStatus = document.getElementById("modal-status");

let activeFilter = "All";

function renderGames() {
  const search = searchInput.value.trim().toLowerCase();

  const filtered = gameList.filter(game => {
    const matchesFilter =
      activeFilter === "All" || game.category === activeFilter;

    const matchesSearch =
      game.name.toLowerCase().includes(search) ||
      game.category.toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  gameGrid.innerHTML = "";

  if (filtered.length === 0) {
    gameGrid.innerHTML =
      '<p class="library-note">NO GAMES FOUND. TRY ANOTHER SEARCH.</p>';
    return;
  }

  filtered.forEach(game => {
    const originalIndex = gameList.indexOf(game);
    const card = document.createElement("article");
    card.className = "game-card";

    card.innerHTML = `
      <div class="game-art" style="--card-glow:${game.color}">
        <div class="game-icon">${game.icon}</div>
      </div>
      <div class="game-card-content">
        <span>${game.category.toUpperCase()}</span>
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <button type="button" data-game-index="${originalIndex}">
          ${game.playable ? "PLAY NOW ↗" : "VIEW GAME ↗"}
        </button>
      </div>
    `;

    gameGrid.appendChild(card);
  });
}

function openGame(index) {
  const game = gameList[index];
  if (!game) return;

  modalTitle.textContent = game.name;
  modalDescription.textContent = game.description;

  modalStatus.textContent = game.playable
    ? "GAME ENGINE READY"
    : "COMING SOON";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

gameGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-game-index]");
  if (!button) return;

  openGame(Number(button.dataset.gameIndex));
});

filterButtons.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll(".filter-button").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderGames();
});

searchInput.addEventListener("input", renderGames);

document.getElementById("modal-close").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("featured-play").addEventListener("click", () => {
  openGame(0);
});

document.getElementById("profile-button").addEventListener("click", () => {
  alert("PLAYER PROFILE SYSTEM — COMING SOON");
});

document.getElementById("menu-button").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("open");
  });
});

renderGames();

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").classList.add("hidden");
  }, 1000);
});
