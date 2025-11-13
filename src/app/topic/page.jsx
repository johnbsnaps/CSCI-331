// app/topic/page.jsx
import RepoInfo from '../components/RepoInfo';

export default function TopicPage() {
  return (
    <main>
      <h1>Project Topic & GitHub Repo</h1>
      <RepoInfo repoUrl="https://github.com/johnbsnaps" />
    </main>
  );
}