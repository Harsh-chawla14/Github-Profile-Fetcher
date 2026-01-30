const form = document.getElementById("searchForm");
const input = document.getElementById("usernameInput");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const profile = document.getElementById("profile");
const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const bio = document.getElementById("bio");
const joinDate = document.getElementById("joinDate");
const portfolio = document.getElementById("portfolio");

const reposSection = document.getElementById("repos");
const repoList = document.getElementById("repoList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = input.value.trim();

  if (!username) return;

  resetUI();
  loading.classList.remove("hidden");

  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);

    if (!userRes.ok) {
      throw new Error("User not found");
    }

    const userData = await userRes.json();
    displayUser(userData);

    const reposRes = await fetch(userData.repos_url);
    const reposData = await reposRes.json();
    displayRepos(reposData);

  } catch (err) {
    error.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
});

function displayUser(user) {
  profile.classList.remove("hidden");

  avatar.src = user.avatar_url;
  nameEl.textContent = user.name || user.login;
  bio.textContent = user.bio || "No bio available";

  joinDate.textContent = formatDate(user.created_at);

  portfolio.href = user.html_url;
  portfolio.textContent = "View GitHub Profile";
}

function displayRepos(repos) {
  reposSection.classList.remove("hidden");
  repoList.innerHTML = "";

  repos
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5)
    .forEach(repo => {
      const li = document.createElement("li");
      const a = document.createElement("a");

      a.href = repo.html_url;
      a.target = "_blank";
      a.textContent = repo.name;

      li.appendChild(a);
      repoList.appendChild(li);
    });
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function resetUI() {
  error.classList.add("hidden");
  profile.classList.add("hidden");
  reposSection.classList.add("hidden");
}
