const RSS_ENV_VAR_KEY = 'RSS_'

const parseEnv = () => {
  const rssVars = Object.entries(process.env)
    .filter(([key]) => key.startsWith(RSS_ENV_VAR_KEY))
    .map(([key, value]) => `${key}=${value}`)
    .join('; ');

  if (rssVars) {
    console.log(rssVars);
  } else {
    console.log(`No ${RSS_ENV_VAR_KEY} environment variables found.`);
  }
};

parseEnv();
