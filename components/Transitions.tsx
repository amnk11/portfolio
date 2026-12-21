// Mirrors the allowed edges in Orion’s domain transition table.
const transitions = [
  ["Draft", "Sent"],
  ["Sent", "Acknowledged"],
  ["Acknowledged", "Accepted, cannot accept or redirected"],
  ["Cannot accept", "Redirected or closed"],
  ["Redirected", "Sent"],
  ["Accepted", "Arrived or no-show"],
  ["Arrived", "In care"],
  ["In care", "Outcome recorded"],
  ["Outcome recorded", "Follow-up pending or closed"],
  ["Follow-up pending", "Closed"],
  ["No-show", "Closed"],
  ["Closed", "None"],
];
export default function Transitions() {
  return (
    <details>
      <summary>Explore all 12 referral states</summary>
      <table>
        <thead>
          <tr>
            <th scope="col">Current state</th>
            <th scope="col">Allowed next states</th>
          </tr>
        </thead>
        <tbody>
          {transitions.map(([from, to]) => (
            <tr key={from}>
              <th scope="row">{from}</th>
              <td>{to}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
