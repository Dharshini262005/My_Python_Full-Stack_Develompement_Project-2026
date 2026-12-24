async function searchGitHub() 
{
    let username = document.getElementById("username").value.trim();
    let profile = document.getElementById("profile");
    let repositories = document.getElementById("repositories");
    let message = document.getElementById("message");
    if (username === "") 
        {
        message.innerHTML = "Please enter a GitHub username!";
        profile.innerHTML = "";
        repositories.innerHTML = "";
        return;
    }
    message.innerHTML = "Loading...";
    profile.innerHTML = "";
    repositories.innerHTML = "";
    try 
    {
        let response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
        if (!response.ok) 
            {
            if (response.status === 404) 
                {
                throw new Error("GitHub user not found!");
            }
            throw new Error("Unable to fetch profile data!");
        }
        let user = await response.json();
        profile.innerHTML = `
            <div class="profile-card">
                <img src="${user.avatar_url}" alt="Profile">
                <h2>${user.name || user.login}</h2>
                <p>Username: ${user.login}</p>
                <p>Bio: ${user.bio || "Not available"}</p>
                <p>Location: ${user.location || "Not available"}</p>
                <p>Public Repositories: ${user.public_repos}</p>
                <p>Followers: ${user.followers}</p>
                <p>Following: ${user.following}</p>
                <a href="${user.html_url}" target="_blank">Visit GitHub Profile</a>
            </div>`;
        let repoResponse = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`);
        if (!repoResponse.ok) 
            {
            throw new Error("Unable to fetch repositories!");
        }
        let repos = await repoResponse.json();
        let repoHTML = `<h2 class="repo-heading">Public Repositories</h2>`;
        if (repos.length === 0) 
            {
            repoHTML += "<p>No public repositories found.</p>";
        } 
        else 
            {
            repos.forEach(repo => {repoHTML += `
                    <div class="repo-card">
                        <h3>${repo.name}</h3>
                        <p>${repo.description || "No description available"}</p>
                        <p>Language: ${repo.language || "Not specified"}</p>
                        <p>Stars: ${repo.stargazers_count}</p>
                        <a href="${repo.html_url}" target="_blank">View Repository</a>
                    </div>`;
            });}
        repositories.innerHTML = repoHTML;
        message.innerHTML = "GitHub data fetched successfully!";
    }
    catch (error) 
    {
        message.innerHTML = error.message;
        profile.innerHTML = "";
        repositories.innerHTML = "";
    }
}