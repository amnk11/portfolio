const offers = [
  [
    "Web apps & SaaS MVPs",
    "For founders testing a product idea, I can build a first feature from sign-in through a responsive interface to a database-backed API.",
    "Riven editor",
    "/projects/riven",
  ],
  [
    "Dashboards & workflows",
    "For operations teams tracking requests in spreadsheets, I can build a dashboard with filters, status changes and role-based actions.",
    "Dashboard work",
    "#experience",
  ],
  [
    "Integrations & fixes",
    "For teams with an existing app, I can connect an API or trace a failed request, fix the cause and add a regression test.",
    "Retry test",
    "/projects/riven#retry",
  ],
  [
    "Offline prototypes",
    "For field teams with patchy coverage, I can prototype local capture and test what happens to queued changes on reconnect.",
    "Sahay sync",
    "/projects/sahay#sync",
  ],
];
export default function Services() {
  return (
    <section id="services">
      <h2>What I can build</h2>
      {offers.map(([title, description, label, href]) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
          <a href={href}>{label} →</a>
        </article>
      ))}
    </section>
  );
}
