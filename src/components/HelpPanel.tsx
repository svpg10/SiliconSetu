import Link from "next/link";
import { REPO_URL } from "@/lib/labels";

// Same place on every page (WCAG 2.2 SC 3.2.6), just above the footer.
export default function HelpPanel() {
  return (
    <aside className="bds-help" aria-labelledby="help-title">
      <h2 id="help-title">Get help</h2>
      <ul className="sm:!grid-cols-2 lg:!grid-cols-4">
        <li>
          <b><Link className="bds-link" href="/check">Check which schemes might fit you</Link></b>
          <span>5 questions, answers stay on your device</span>
        </li>
        <li>
          <b><Link className="bds-link" href="/calls">See what you can apply to now</Link></b>
          <span>Open calls across ISM, DLI, C2S and NIELIT</span>
        </li>
        <li>
          <b><a className="bds-link" href="mailto:helpdesk@ism.gov.in">Ask the India Semiconductor Mission</a></b>
          <span>Official helpdesk: helpdesk@ism.gov.in</span>
        </li>
        <li>
          <b><a className="bds-link" href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer">Report a mistake on this site</a></b>
          <span>On GitHub, with a link to your source</span>
        </li>
      </ul>
    </aside>
  );
}
