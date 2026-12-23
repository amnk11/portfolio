import Image from "next/image";
import { Wordmark } from "@/components/SiteNav";
import { metadataFor } from "@/config/meta";
import builder from "@/public/riven-builder-mobile.webp";
import dashboard from "@/public/riven-dashboard-mobile.webp";
import review from "@/public/sahay-review-mobile.webp";
import referrals from "@/public/sahay-dashboard-mobile.webp";

export const metadata = {
  ...metadataFor("Work showcase | Aman Kumar", "Selected full-stack product work: Riven and Sahay.", "/showcase"),
  robots: { index: false, follow: false },
};

export default function Showcase() {
  return (
    <>
      <header className="site-header"><div className="wrap showcase-nav"><Wordmark linked={false} /><nav aria-label="Showcase navigation"><a href="#riven">Riven</a><a href="#sahay">Sahay</a></nav></div></header>
      <main id="main" className="wrap showcase">
        <header className="showcase-intro"><p className="identity">Aman Kumar <span>Independent full-stack developer</span></p><h1>Selected product work.</h1><p className="big">Real interfaces, reliable data workflows and tested engineering decisions.</p><p>For questions about my work or your project, please continue the conversation through Upwork Messages.</p></header>
        <section id="riven" className="showcase-project">
          <div className="showcase-copy"><p className="kind">Deployed form-building product</p><h2>Riven</h2><p className="big">A drag-and-drop form builder with conditional logic and automated response delivery.</p><h3>My contribution</h3><p>Built the editor, visual flow canvas, submission API and Google Sheets worker. The server validates answers against the selected path and stores responses and delivery records together.</p><h3>Reliability evidence</h3><p>A recorded integration test using two concurrent requests with the same form and attempt ID returned the same response ID and created one delivery record with one active integration. This does not prove exactly-once external delivery.</p><p className="stack">Next.js / TypeScript / Express / tRPC / PostgreSQL</p></div>
          <div className="showcase-images"><figure><Image src={builder} alt="Riven mobile form editor with sample questions" sizes="(max-width:600px) 45vw, 260px" /><figcaption>Form editor · demo</figcaption></figure><figure><Image src={dashboard} alt="Riven mobile dashboard with demo forms" sizes="(max-width:600px) 45vw, 260px" /><figcaption>Dashboard · demo</figcaption></figure></div>
        </section>
        <section id="sahay" className="showcase-project">
          <div className="showcase-copy"><p className="kind">Offline-first · Team prototype</p><h2>Sahay</h2><p className="big">A healthcare referral prototype designed for inconsistent connectivity.</p><h3>My contribution</h3><p>Worked on local persistence in IndexedDB using Dexie, batched synchronization, bounded retries, conflict flags and referral workflow logic. The server maintains role checks and a 12-state referral model.</p><h3>Important distinction</h3><p>Local save, server synchronization and receiving-staff acknowledgment are separate events. Conflicts require review; SMS delivery is simulated. Public deployment offline restart is unverified. This is not a clinically validated product.</p><p className="stack">Next.js / Dexie / Express / PostgreSQL</p></div>
          <div className="showcase-images sahay-showcase"><figure><Image src={review} alt="Sahay mobile handoff review using demo patient data" sizes="(max-width:600px) 45vw, 260px" /><figcaption>Referral review · demo</figcaption></figure><figure><Image src={referrals} alt="Sahay mobile referral dashboard with a dispatched demo referral" sizes="(max-width:600px) 45vw, 260px" /><figcaption>Referral status · demo</figcaption></figure></div>
        </section>
        <footer className="showcase-footer"><h2>Let’s discuss your project.</h2><p>Please use Upwork Messages to talk about requirements, scope and next steps.</p></footer>
      </main>
    </>
  );
}
