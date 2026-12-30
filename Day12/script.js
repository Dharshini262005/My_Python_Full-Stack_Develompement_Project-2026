const searchForm = document.getElementById("searchForm");
const usernameInput = document.getElementById("username");
const profile = document.getElementById("profile");
const repositories = document.getElementById("repositories");
const message = document.getElementById("message");
searchForm.addEventListener("submit", function(event)
 {
    event.preventDefault();
    console.log("Search button clicked");
    searchGitHub();
});
async function searchGitHub() 
{
    const username = usernameInput.value.trim();
    profile.innerHTML = "";
    repositories.innerHTML = "";
    if (username === "") 
        {
        message.textContent = "Please enter a GitHub username!";
        return;
    }
    message.textContent = "Loading...";
    try {
        const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
        if (!response.ok) 
            {
            throw new Error(response.status === 404 ? "GitHub user not found!": "Unable to fetch profile data!");
        }
        const user = await response.json();
        const card = document.createElement("div");
        card.className = "profile-card";
        const image = document.createElement("img");
        image.src = user.avatar_url;
        image.alt = "GitHub Profile";
        const name = document.createElement("h2");
        name.textContent = user.name || user.login;
        card.append(image, name);
        const details = [
            `Username: ${user.login}`,
            `Bio: ${user.bio || "Not available"}`,
            `Location: ${user.location || "Not available"}`,
            `Repositories: ${user.public_repos}`,
            `Followers: ${user.followers}`,
            `Following: ${user.following}`
        ];
        details.forEach(detail => 
            {
            const p = document.createElement("p");
            p.textContent = detail;
            card.appendChild(p);
        });
        const link = document.createElement("a");
        link.href = user.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Visit GitHub Profile";
        card.appendChild(link);
        profile.appendChild(card);
        const repoResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`);
        if (!repoResponse.ok) 
            {
            throw new Error("Unable to fetch repositories!");
        }
        const repos = await repoResponse.json();
        const heading = document.createElement("h2");
        heading.textContent = "Public Repositories";
        repositories.appendChild(heading);
        if (repos.length === 0) 
            {
            const p = document.createElement("p");
            p.textContent = "No public repositories found.";
            repositories.appendChild(p);
        }
        repos.forEach(repo => {
            const repoCard = document.createElement("div");
            repoCard.className = "repo-card";
            const repoName = document.createElement("h3");
            repoName.textContent = repo.name;
            const description = document.createElement("p");
            description.textContent =repo.description || "No description available";
            const language = document.createElement("p");
            language.textContent =`Language: ${repo.language || "Not specified"}`;
            const stars = document.createElement("p");
            stars.textContent = `Stars: ${repo.stargazers_count}`;
            const repoLink = document.createElement("a");
            repoLink.href = repo.html_url;
            repoLink.target = "_blank";
            repoLink.rel = "noopener noreferrer";
            repoLink.textContent = "View Repository";
            repoCard.append(repoName, description, language, stars, repoLink);
            repositories.appendChild(repoCard);
        });
        message.textContent = "GitHub data fetched successfully!";
    }
     catch (error) 
    {
        message.textContent = error.message;
        profile.innerHTML = "";
        repositories.innerHTML = "";
    }
}