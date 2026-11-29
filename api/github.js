/**
 * Vercel Serverless Function: /api/github
 * Securely queries GitHub GraphQL API without exposing personal access tokens in client code.
 */

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const username = process.env.GH_USERNAME || 'mahivyas001';
  const token = process.env.GITHUB_TOKEN || process.env.GH_PAT;

  const graphqlQuery = {
    query: `
      query($login: String!) {
        user(login: $login) {
          name
          bio
          location
          followers {
            totalCount
          }
          repositories(first: 10, isFork: false, orderBy: {field: STARGAZERS, direction: DESC}) {
            totalCount
            nodes {
              name
              description
              stargazerCount
              url
              primaryLanguage {
                name
                color
              }
            }
          }
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                name
                description
                stargazerCount
                url
                primaryLanguage {
                  name
                  color
                }
              }
            }
          }
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `,
    variables: { login: username }
  };

  try {
    const headers = {
      'User-Agent': 'Pixel-Art-Portfolio',
      'Content-Type': 'application/json'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers,
      body: JSON.stringify(graphqlQuery)
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const json = await response.json();

    if (json.errors) {
      throw new Error(json.errors[0]?.message || 'GraphQL error');
    }

    const userData = json.data?.user;
    if (!userData) {
      throw new Error('User not found');
    }

    // Use pinned repos if available, else top non-fork repositories
    const rawRepos = (userData.pinnedItems?.nodes?.length > 0)
      ? userData.pinnedItems.nodes
      : (userData.repositories?.nodes || []);

    const projects = rawRepos
      .filter(r => r.name !== username)
      .slice(0, 4)
      .map(r => ({
        name: r.name,
        description: r.description || 'Full-stack software and AI development repository.',
        stars: r.stargazerCount || 0,
        language: r.primaryLanguage?.name || 'Python',
        color: r.primaryLanguage?.color || '#3572A5',
        url: r.url
      }));

    const result = {
      name: userData.name || 'Mahi Vyas',
      username: username,
      location: userData.location || 'Bhubaneswar, India',
      bio: userData.bio || 'Building things that learn, and shipping them to the web.',
      followers: userData.followers?.totalCount || 0,
      totalRepos: userData.repositories?.totalCount || 0,
      totalContributions: userData.contributionsCollection?.contributionCalendar?.totalContributions || 0,
      projects,
      weeks: userData.contributionsCollection?.contributionCalendar?.weeks || []
    };

    // Cache response for 1 hour on Vercel Edge CDN
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(result);
  } catch (err) {
    console.error('Serverless function error:', err);
    return res.status(500).json({ error: err.message, fallback: true });
  }
}
