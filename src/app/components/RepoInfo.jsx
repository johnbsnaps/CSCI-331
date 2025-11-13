// app/components/RepoInfo.jsx

export default function RepoInfo({ repoUrl }) {
  return (
    <p>
      I want to explore how web apps can interact with public blockchains, 
      showing users real on-chain data in a clean, understandable way. 
      My project will be a simple blockchain dashboard that lets users 
      enter an address and view balances and recent transactions, focusing 
      on the usability of complex technical data.{' '}
      You can view the code for this assignment on GitHub here:{' '}
      <a href={repoUrl} target="_blank" rel="noopener noreferrer">
        {repoUrl}
      </a>.
    </p>
  );
}
