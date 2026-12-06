// Same slot and behaviour as the BDS official-site banner, with the honest message for an unofficial site.
export default function UnofficialBanner() {
  return (
    <details className="bds-govbanner">
      <summary className="bds-container">
        An independent website, not a Government of India site <span className="bds-more">Here&apos;s how to check</span>
      </summary>
      <div className="bds-govbanner-body bds-container">
        <p>
          <strong>Official sites use .gov.in</strong>
          This site doesn&apos;t. It is an open-source project with no link to MeitY or the India Semiconductor Mission.
        </p>
        <p>
          <strong>Every fact links to its source</strong>
          Check the source on each page, and confirm on{" "}
          <a className="bds-link" href="https://ism.gov.in/" target="_blank" rel="noopener noreferrer">ism.gov.in</a> before you act.
        </p>
      </div>
    </details>
  );
}
