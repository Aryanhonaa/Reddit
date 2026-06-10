


export async function fetchGithubRepos(topic: string) {
    const url = `https://api.github.com/search/repositories?q=topic:${encodeURIComponent(topic)}`;
  

    const res = await fetch(url, {
        method: "GET",
        headers: {
            Accept: "application/vnd.github+json",
        },
    });
   
  
    if (!res.ok) {
      throw new Error(`Failed to fetch repos for topic: ${topic} (${res.status})`);
    }
  
    const data = await res.json();
  
    if (!data?.items) {
      throw new Error('Unexpected response from GitHub');
    }
  
    return data.items.map((repo: any) => ({
      id: repo.id,
      title: repo.name,
      author: repo.owner.login,
      score: repo.stargazers_count,
      url: repo.html_url,
      permalink: repo.html_url,
      numComments: repo.open_issues_count,
      description: repo.description,
      forks: repo.forks_count,
      language: repo.language,
    }));
  }