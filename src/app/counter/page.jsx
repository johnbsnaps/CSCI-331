// app/counter/page.jsx
import Counter from '../components/Counter';

export default function CounterPage() {
  return (
    <main>
      <h1>Counter Page</h1>
      <p>Both counters reset to 0 when the value goes above 10.</p>

      {/* Counter that increments by 1 */}
      <Counter step={1} buttonColor="#1e90ff" />

      {/* Counter that increments by 2 */}
      <Counter step={2} buttonColor="#32cd32" />
    </main>
  );
}