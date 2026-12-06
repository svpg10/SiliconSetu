# Real pain points of Indian ECE/VLSI students and early-stage Indian chip startups, and the SiliconSetu features that answer them

Research date: 2026-12-06. Scope: India only.

**Method note:** Reddit is blocked to the research tool (the API refused reddit.com), and Quora and LinkedIn threads did not appear in any search. So the student "voice" below comes from career and Q&A sites (Careers360), job boards, and training-institute blogs, **not** from first-hand Reddit or Quora posts. Many student-side sources are commercial training vendors with an incentive to talk up demand and talk down free paths. They are flagged where it matters.

---

## 1. Students: how do Indian students get into VLSI, what blocks them, and what free resources exist?

### Takeaway
The blockers come up again and again: no access to EDA tools outside paid institutes or C2S-enrolled colleges, confusion over which track to pick and whether an M.Tech is needed, institute "placement guarantees" with fine print, and noisy job listings. Free routes now exist (C2S/ChipIN EDA access through institutions, quarterly SCL 180nm student shuttles, open-source flows including an SCL180 open-flow effort), but they are scattered and run through institutions, so an individual student cannot easily see whether they qualify.

### Cited Findings
**Entry paths and track choice**
- Product and service companies hire B.Tech ECE/EEE freshers directly into VLSI, mainly in **verification and physical design**. Verification has the most openings. Physical design is harder without a strong electronics base. — [Scaler VLSI roadmap 2026](https://www.scaler.com/blog/vlsi-roadmap/); [Beincareer 2026 roadmap](https://beincareer.com/vlsi-semiconductor-careers-india-2026/)
- An M.Tech in VLSI or Microelectronics from a reputed institute is "strongly preferred" for design and architecture roles. Without one, guidance points to verification or service-company roles. — [Beincareer](https://beincareer.com/vlsi-semiconductor-careers-india-2026/); [GUVI: No job after ECE](https://www.guvi.in/blog/job-after-ece/) (both are commercial career sites)
- Preparation estimates vary: 6–12 months in one source, 4–6 months in another (RTL, one UVM verification project, basic tool familiarity). Suggested portfolio projects include a 4-bit ALU, FIFO and UART, with RTL and testbench code on GitHub. — [ChipXpert fresher roadmap 2026](https://chipxpert.in/vlsi-career-roadmap-ece-freshers-2026/); [Scaler](https://www.scaler.com/blog/vlsi-roadmap/)
- Employers look for solid digital logic, CMOS basics, timing analysis and an understanding of the whole design flow. — [VLSIFirst: companies hiring freshers 2026](https://vlsifirst.com/blog/vlsi-companies-hiring-freshers) (training vendor)
- **Eligibility confusion around M.Tech:** a student on Careers360 asked about having a B.Tech EE plus a GATE ECE paper while "lower NIT doesn't allow btech EE in mtech VLSI", and wanted to know which private colleges to try instead. — [Careers360 Q&A](https://www.careers360.com/question-i-have-done-btech-in-ee-given-gate-paper-in-ece-but-lower-nit-doesnt-allow-btech-ee-in-mtech-vlsi-what-are-some-private-college-where-i-can-do-mtech-vlsi)
- M.Tech VLSI cost examples: NIT Goa about ₹1.71 lakh total and Amrita Coimbatore about ₹3.46 lakh total ([Careers360 NIT Goa](https://www.careers360.com/university/national-institute-of-technology-goa/mtech-vlsi-course), [Careers360 Amrita](https://www.careers360.com/colleges/amrita-school-of-engineering-coimbatore/mtech-vlsi-design-course)). VIT-AP first year is ₹1.93 lakh ([Collegedunia](https://s2.collegedunia.com/university/59270-vit-university-vit-ap-guntur/master-of-technology-mtech-vlsi-design-2659)).

**Paid training institutes**
- "Placement guarantees" often carry fine print: attendance thresholds, mandatory project completion, and time limits of about 6–12 months. Guides advise asking for written terms and refund policies, and they treat "minimum ₹10 LPA guarantee" claims as a red flag. — [ChipEdge reality check 2026](https://chipedge.com/resources/vlsi-institute-in-bangalore-for-100-placement-guarantee-reality-check-2026/) (note: ChipEdge is itself an institute)
- Guarantees often don't define what counts as a placement, for example any job versus a VLSI job. — [ChipEdge Hyderabad guide](https://chipedge.com/resources/vlsi-training-institute-hyderabad-what-to-look-for/)
- VLSIGuru publicly says it gives **no** placement guarantee, only support plus monthly tests. — [VLSIGuru placement policy](https://vlsiguru.com/blog/placement-support-policy). Others advertise "100% placement" with no independent verification. — [CETPA](https://www.cetpainfotech.com/technology/vlsi-training); [IndiaMART listings](https://m.indiamart.com/impcat/vlsi-training.html)
- EDA software costs far more than a student can afford, and fresher openings are few. Both are given as reasons students turn to paid programmes that provide tool access. — [Internset blog](https://blog.internset.com/what-are-vlsi-related-core-companies-in-india-for-freshers-where-can-i-apply-without-work-experience/)

**Free and subsidised resources (government)**
- C2S's ChipIN Centre at C-DAC provides shared access to commercial EDA tools, HPC, IP libraries and mentoring. The listed vendors are Synopsys, Cadence, IBM, Siemens EDA, Ansys, Keysight, Silvaco, AMD and Renesas. — [PIB C2S document, Jan 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026118760301.pdf) (via search snippet; the PDF text was not machine-readable)
- **Access runs through institutions, not individual students.** A student has to ask whether their college is enrolled. The C2S portal has a request route for institutions that are not financially supported. — [BitForBytes: C2S EDA tools list](https://bitforbytes.in/blog/c2s-programme-eda-tools-list) (secondary)
- 278 academic institutions (C2S) and 72 startups (DLI) are approved for advanced EDA tools. Designs are pooled every three months and sent to **SCL Mohali (180 nm)**. Five shuttles from Dec 2024 to Nov 2025 carried **122 design tapeouts from 46 institutions**. — [PIB release PRID 2196422](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2196422&reg=1&lang=1) (page returned 403 on fetch, figures from search snippet); [PIB PDF copy](https://d2p5j06zete1i7.cloudfront.net/Cms/admin/PressRelease/1764505761.pdf)
- SCL fabricated 20 student-designed chips, with 36 more due by year-end (July 2025). — [Business Standard, Jul 2025](https://www.business-standard.com/industry/news/scl-completes-fabrication-of-20-chips-designed-by-students-36-more-being-fabricated-by-year-end-125072700541_1.html)
- Users have logged over 175 lakh hours on shared national EDA tools. — [InsightsOnIndia, Jan 2026](https://www.insightsonindia.com/2026/01/19/chips-to-start-up-c2s-programme/) (secondary)
- SMART lab at NIELIT Calicut provides certification and niche technical training. — [OpenGov Asia](https://opengovasia.com/india-expanding-access-to-next-gen-chip-design-and-innovation/?c=au)

**Free and open-source resources**
- VSD (Kunal Ghosh) reported mapping the Indian SCL 180nm PDK to an open-source flow. Students can do RTL-to-GDS and test on silicon, and the Caravel (Sky130) design was converted to SCL180 with open tools (webinar on 8 Feb 2026). — [Electronics For You](https://www.electronicsforu.com/news/empowering-chip-design-in-india)
- **Caveat:** a VSD SCL180 reference repo says access is limited to people with Synopsys tool access and a signed NDA with SCL, so the PDK is not freely redistributable. — [GitHub vsdip/vsdRiscvScl180](https://github.com/vsdip/vsdRiscvScl180)
- LibreLane (successor to OpenLane) was released in Aug 2025. Its Classic flow supports GF180, and Tiny Tapeout uses LibreLane-based flows as its ASIC backend. — [FOSSi Foundation, 17 Aug 2025](https://fossi-foundation.org/blog/2025-08-17-librelane)
- SiliconSprint, an Indian "LeetCode for Verilog/SystemVerilog" platform, wants to build an India tiny-tapeout programme. NIT professors have suggested adding the SCL180 PDK. This is still at the idea stage. — [Electronics For You](https://www.electronicsforu.com/news/tiny-tape-out-programme-aims-to-connect-students-with-indian-fabs)

### Inferences
- The biggest information asymmetry is **"which free route applies to *me*"**: C2S access depends on the student's college, shuttles run through faculty, and the open SCL180 flow is under NDA. A student cannot easily find out whether their institute is one of the 278.
- Paid institutes sell three things: tool access, a structured roadmap, and placement hope. A free static site can match the first two (an open-tool stack plus a C2S lookup, and roadmaps with progress tracking) and replace the third with honest, sourced data.
- Track choice matters a lot: verification is the largest fresher funnel, and design/architecture leans towards M.Tech holders. A track chooser that is honest about this tradeoff would be useful.

### Gaps
- No first-hand Reddit, Quora or LinkedIn complaints could be retrieved (reddit.com is blocked to the tool, and Quora/LinkedIn did not appear in results). Common forum themes such as service-company bonds, "fake experience" and institute fee levels (₹1–2.5 lakh is often cited) **are not verified here**.
- No public list of the 278 C2S institutions was found. Whether one exists is a key dependency for a "Is my college in C2S?" lookup.
- No sourced data was found on analog, DFT or packaging/OSAT entry routes for students, or on how widely NPTEL VLSI courses are used.
- No sourced interview-question data (what is actually asked per track) was collected.

---

## 2. Which semiconductor companies in India hire freshers and interns, where, in which roles, and for what pay?

### Takeaway
Fresher pay is very opaque. Published fresher ranges run from about ₹3 LPA (services and training-linked firms) to ₹15–30 LPA (top product MNCs), and almost all figures are self-reported or estimated by aggregators. Manufacturing (Micron Sanand, Tata Dholera) opens a new **diploma and technician** route with very different pay and eligibility. Job-board counts are noisy (42 vs 13,000+ "fresher VLSI" listings depending on the site).

### Cited Findings
- **Fresher salary spread (career blogs, 2025–2026):** sources give fresher bands of ₹3–6 LPA, ₹4–7 LPA, ₹5.5–8.5 LPA (citing AmbitionBox) and ₹6–12 LPA. One says freshers with an M.Tech from a top college join Intel, Qualcomm or Samsung at ₹15–30 LPA. Product companies pay meaningfully more than services-heavy VLSI firms for the same batch. — [Futurense salary 2026](https://www.futurense.com/blog/vlsi-engineer-salary-in-india); [semiconductor.cv salary guide](https://semiconductor.cv/salary-guide); [MOSart Labs](https://mosartlabs.com/what-are-the-salary-trends-for-vlsi-engineers-in-india-abroad/); [SalaryInsight](https://salaryinsight.in/vlsi-engineer-salary/). Caveat: the search summary pooled these, and the exact figure-to-URL mapping was not verified one by one. All are commercial sites.
- **Texas Instruments (Bengaluru):**
  - Talentd puts fresher pay at about ₹8–15 LPA across openings, and ₹15–25 LPA for a Digital IC Design Engineer. — [Talentd TI](https://www.talentd.in/companies/texas-instruments)
  - JobInsider estimates ₹18–27.4 LPA for a 2025/26-batch digital design role, and notes that TI has not stated this figure. — [JobInsider](https://www.jobinsider.in/jobs/ti-vlsi-digital-design-engineer-job-26/)
  - Glassdoor shows ₹18–30 L/yr for digital design engineers (143 reports, not limited to freshers). — [Glassdoor TI India](https://www.glassdoor.co.in/Salary/Texas-Instruments-Salaries-E651.htm)
  - Weekday estimates about ₹17.22 L for freshers. — [Weekday](https://www.weekday.works/salary/what-salary-does-texas_instruments-pay)
- **Qualcomm India:** entry-level roles fall around ₹16–25 LPA by role, and a fresher hardware engineer is listed at about ₹25.5 L. The overall fresher range shown is ₹4.2–34.5 L. — [upGrad Qualcomm salary 2026](https://www.upgrad.com/blog/qualcomm-salary-in-india/) (aggregator)
- **Services entry roles:** Wipro ELITE_VLSI (Bengaluru) is a fresher support role (coding, unit testing, documentation), and no EDA tool is listed. — [FreshersHunt](https://freshershunt.in/wipro-vlsi-hiring-2026/). Siliconus Technologies hires PD freshers and trains them on industry tools after hiring. — [Internset](https://blog.internset.com/what-are-vlsi-related-core-companies-in-india-for-freshers-where-can-i-apply-without-work-experience/)
- **Listing noise:** Glassdoor showed 42 "fresher VLSI" jobs in India (Nov 2026) — [Glassdoor](https://www.glassdoor.co.in/Job/india-fresher-vlsi-jobs-SRCH_IL.0,5_IN115_KO6,18.htm). Jooble showed 13,267 "VLSI fresher" vacancies for New Delhi alone (Apr 2026) — [Jooble](https://in.jooble.org/jobs-vlsi-fresher/New-Delhi). Aggregators clearly inflate.
- India recorded about 3,181 VLSI job openings in March 2025, up from about 3,040 in January 2025. — [Futurense career guide](https://www.futurense.com/blog/vlsi-career-in-india) (via search summary; primary data source not named)
- **Micron Sanand:** a 12-month Technician Apprentice role for 2026 diploma graduates, with a minimum CGPA of 6.5, a ₹18,000/month stipend plus NAPS support, on-site rotating shifts, and applications only via Micron's official careers portal. — [DiplomaWallah](https://diplomawallah.in/micron-technology-technician-apprentice-recruitment-2026); [YoHire](https://yohire.in/job/micron-india-hiring-2026-1787468408); [Entri Micron guide](https://entri.app/blog/micron-semiconductor-india-fresher-hiring/) (third-party job blogs)
- **Tata Electronics Dholera:**
  - The only concrete fresher listing found was a Management Trainee role for MBAs (supply chain/ops), posted at Dholera. — [FreshersRecruitment](https://freshersrecruitment.co.in/tata-electronics-recruitment-2026/)
  - The fab is described as about 50% complete, with trial production targeted for Dec 2026. — [Entri Gujarat fab hiring](https://entri.app/blog/semiconductor-jobs-in-gujarat-sanand-and-dholera-fab-hiring/)
  - Claim that new graduate engineers are being sent to PSMC Taiwan for training: a polytechnic promotional article, low reliability. — [Diviseema Polytechnic](https://diviseemapolytechnic.org/tatas-91k-cr-chip-fab-rises-creating-a-new-tech-hub/)
  - Official careers page: [tataelectronics.com/work-with-us](https://www.tataelectronics.com/work-with-us)
- **Talent demand:**
  - TeamLease (June 2024) projects a need for 2.5–3 lakh skilled professionals by 2027 across R&D, design, manufacturing and advanced packaging. — [Business Standard, Jun 2024](https://www.business-standard.com/industry/news/india-s-chip-industry-to-face-shortage-of-300-000-professionals-by-2027-124061100186_1.html)
  - Endiya Partners puts India's design workforce at about 1.5 lakh, roughly 20% of global design talent, and projects a 10,000–13,000 shortfall of fab-trained workers by 2027. — [Communications Today](https://www.communicationstoday.co.in/indias-semiconductor-push-faces-key-manufacturing-gap-despite-design-strength/)
  - Minister Vaishnaw cited a projected global shortage of 1 million semiconductor professionals by 2030 (Aug 2025). — [NewsOnAir](https://www.newsonair.gov.in/world-projected-to-face-shortage-of-one-million-semiconductor-professionals-by-2030-ashwini-vaishnaw)

### Inferences
- "Shortage of 3 lakh" alongside "only 42 fresher listings" is the core contradiction students feel. The demand is for *industry-ready* or manufacturing-floor people, not generic graduates. A site that separates design-fresher, services-fresher, fab-technician and OSAT routes would resolve much of that confusion.
- Salary figures must be shown as **ranges with source, date and "self-reported/estimated" tags**, never as one number. That alone sets the site apart from vendor blogs.
- Every fresher listing should send users to the official careers portal, since scam and aggregator noise is a real issue (Micron itself warns to apply only via its portal).

### Gaps
- No verified fresher programmes or packages were found for Intel, AMD, NVIDIA, Synopsys, Cadence, Microchip, NXP, Infineon, MediaTek, ADI, CG Semi or Kaynes. Their official careers pages were not checked in this pass.
- No primary salary survey (NASSCOM/IESA/Deloitte) for VLSI freshers was found. Levels.fyi India pages did not show up.
- City distribution of fresher roles (Bengaluru, Hyderabad, Noida, Chennai, Ahmedabad/Sanand) is assumed by the industry but was not sourced here.

---

## 3. Startups: what do Indian fabless startups say about DLI, funding, MPW/tape-out, EDA costs and mentorship?

### Takeaway
DLI uptake is well below target (24 startups vs a 100 target, and the FY26 corpus was halved to ₹105 cr). The most-cited pain points are the **Indian-ownership lock-in** (3 years after the final milestone payout) that clashes with foreign VC, slow disbursement, a convoluted application, per-application caps that are small next to advanced-node tape-outs, 18% GST on imported test chips, no procurement preference, and no funding mechanism *after* the first chip. EDA and shuttle access are partly solved by ChipIN and SCL 180 nm, but only at a mature node.

### Cited Findings
**DLI uptake, rules and disbursement**
- DLI Phase 1 onboarded only 24 startups against a target of 100. The government halved the FY26 budgeted corpus to ₹105 crore. Beneficiaries must be majority Indian-owned, which deters diaspora founders and shuts out foreign-VC-backed firms. Raja Manickam (iVP Semiconductors, Chennai) said there has been "strong reluctance among our Indian diaspora" to apply. — [The Ken, 23 Mar 2026](https://the-ken.com/story/india-wants-a-chip-design-hub-without-the-founders-who-can-make-it-happen/) (paywalled; visible portion only)
- From BharatNama, 16 Sep 2026, citing PIB and trade press — [link](https://bharatnama.substack.com/p/57-why-is-indias-best-chip-design):
  - 24 DLI projects, about ₹900 cr in total.
  - Only **14 of 24** have raised any VC, about ₹650 cr together.
  - Beneficiaries must stay Indian-owned for **3 years after the final milestone payout**, and a founder says there is "no choice but to seek funds outside India".
  - **18% GST** applies on imported test chips used for validation.
  - There is no procurement preference for Indian-designed chips in government surveillance, defence or energy-meter projects.
  - Caps are ₹15 cr per application for product design and ₹30 cr for deployment (per PIB).
  - The DLI 2.0 draft shifts from reimbursement to equity or convertible debt, which founders warn will deter VCs.
- An earlier report said 12 startups were approved and ₹133 cr committed, but only ₹7 cr had been disbursed. The date is unclear and likely outdated. — [ToppersNotes](https://toppersnotes.co/current-affairs/blog/govt-clears-12-indian-startups-for-incentives-under-chip-design-plan-xWrY)
- Policy analysis cites a "convoluted application process", delayed disbursement and a lack of departmental cooperation as deterrents. — [IMPRI](https://www.impriindia.com/insights/semiconductor-design-linked-incentive/)
- Chip startups fear the new policy (DLI 2.0) may hurt growth (May 2026). — [StartupWired, 21 May 2026](https://startupwired.com/2026/05/21/indian-chip-startups-fear-new-policy-may-hurt-growth/). DLI-backed startups are asking for a procurement push. — [Communications Today](https://www.communicationstoday.co.in/indias-dli-backed-chip-startups-seek-procurement-push-to-stay-indian/)

**Funding gaps**
- Ankur Capital's Vishal Katariya at SEMICON India 2026 said DLI support of about ₹10–30 cr de-risks seed rounds, but "companies still need capital for engineering work and volume production after the first chip". He said no specific mechanism exists for that stage and suggested the RDI fund. — [EE Times, 24 Sep 2026](https://www.eetimes.com/semicon-india-2026-startup-mitra-sheds-light-on-early-stage-silicon-startup-funding/)
- IESA's Startup Mitra pitch round (SEMICON India 2026) picked 11 startups. The winners were Elphins, Meukron, Multi Nano Sense and CraftifAI. Synopsys committed $250k in tool, storage and licence credits. The pool size conflicts within the article (200 vs 70+ applications). — [EE Times](https://www.eetimes.com/semicon-india-2026-startup-mitra-sheds-light-on-early-stage-silicon-startup-funding/)
- Funding totals conflict: Speciale Invest and the Startup Policy Forum give about $61.9M for H1 2026 and $76.6M for 2025 ([Seafund](https://seafund.in/article/india-semiconductor-ecosystem-2026/)). Tracxn gives $620.2M for 2025 ([Seafund](https://seafund.in/article/indian-semiconductor-startups-why-semiconductor-investors-india-are-looking-beyond-chip-design/)). The methodologies differ.

**EDA, MPW and tape-out costs**
- One startup CEO named money for EDA tools and tape-out as the biggest hurdle. Another named VLSI design talent and access to MPW shuttles. A design startup may need USD 10–50M, which can come down with access to talent and tools. — [Entrepreneur India](https://india.entrepreneur.com/starting-a-business/how-indian-startups-are-etching-semicon-dreams/472834)
- Post-fab packaging and testing infrastructure is a bottleneck that delays customer commitments (attributed to Mindgrove's CEO in the search summary, but the exact page was not verified). — [Seafund](https://seafund.in/article/india-semiconductor-ecosystem-2026/)
- An international foundry MPW run costs $100k–500k per iteration — [StartupWire](https://www.startupwire.in/post/indias-semiconductor-ecosystem-moves-toward-scale-eda-tools-chip-design). A Substack analysis puts 28 nm MPW at about $50–150k and Indian NRE at ₹1–70 cr per chip, with no clear primary source (whether it is BharatNama or another Substack was not confirmed).
- ISM 2.0: more than 105 startups access enterprise EDA tools, and there is a target of 200 chip-design companies. — [StartupWire](https://www.startupwire.in/post/india-targets-200-chip-design-companies-under-ism-2-0-eda-tools)
- SCL is supporting MPW runs for academia and early-stage startups via ChipIN, but at **180 nm**. — [PIB PRID 2196422](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2196422&reg=1&lang=1); [Tribune](https://www.tribuneindia.com/news/chandigarh/mohali-lab-fabricated-20-semiconductor-chip-designs-minister-in-lok-sabha/)
- Investors increasingly want a pilot or anchor customer, and the commercialisation gap after tape-out is 6–12 months. — [shattered.io](https://shattered.io/india-chip-design-startups-commercialisation-hurdle-2026/); [Lapaas Voice](https://lapaasvoice.com/chip-design-companies-face-a-long-road-to-volume-sales-as-indias-semiconductor-ambitions-grow) (low-tier outlets)

### Inferences
- A founder's hardest pre-application question is **"if I raise from a foreign VC later, do I lose DLI?"** That can be modelled statically: the ownership rule, the 3-year lock after the final milestone, and the caps.
- Founders lack one place that shows the **whole capital ladder**: C2S/ChipIN EDA → DLI → Startup Mitra / vendor credits → seed VCs → RDI fund. They also lack a map of which tape-out route fits which node and budget.
- The rules are changing (DLI 2.0 draft, ISM 2.0), so a dated **policy change log** is valuable by itself.

### Gaps
- No first-hand founder accounts of DLI paperwork steps, per-milestone document lists, or actual disbursal lead times (months) were found. The Ken's article is mostly paywalled.
- No current official disbursed-vs-sanctioned DLI figure (2026) was found.
- No sourced data on mentorship programmes (e.g., incubators like IITM/IISc, or vendor startup programmes beyond Synopsys) was found.
- No reliable EDA licence price data was found, since vendors don't publish it.

---

## 4. Which pain points can a free, static, open-source site solve with information and browser tools? (Pain point → feature)

### Takeaway
Nearly every pain point above comes down to **scattered, undated, vendor-biased or institution-gated information**. A static site can beat paid institutes, job aggregators and vendor blogs with three things: (a) every fact carries a source and a "last verified" date, (b) eligibility and decision logic is run in the browser against the user's own situation, and (c) progress is saved in localStorage with no login. Live job feeds and application status tracking need a backend or would go stale, so leave them out.

### Cited Findings (pain point → proposed feature; the evidence comes from Sections 1–3)

| # | Pain point (evidence) | Feature idea for SiliconSetu (static) |
|---|---|---|
| 1 | Students can't tell if they can access C2S EDA tools or shuttles; access runs via 278 institutions ([PIB](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2196422&reg=1&lang=1), [BitForBytes](https://bitforbytes.in/blog/c2s-programme-eda-tools-list)) | **"Is my college in C2S?" lookup** plus a "how to ask your HoD" email template and the institution request-route link. Needs the institution list (see Gaps). |
| 2 | EDA tools are unaffordable, which pushes students to paid institutes ([Internset](https://blog.internset.com/what-are-vlsi-related-core-companies-in-india-for-freshers-where-can-i-apply-without-work-experience/)) | **Free tool stack page**: Icarus/Verilator (sim), Yosys (synth), LibreLane/OpenLane (RTL→GDS), with "what commercial tool this replaces" and the SCL180 open-flow NDA caveat ([FOSSi](https://fossi-foundation.org/blog/2025-08-17-librelane), [VSD repo](https://github.com/vsdip/vsdRiscvScl180)). |
| 3 | Institute "placement guarantees" with fine print ([ChipEdge](https://chipedge.com/resources/vlsi-institute-in-bangalore-for-100-placement-guarantee-reality-check-2026/), [VLSIGuru](https://vlsiguru.com/blog/placement-support-policy)) | **"Before you pay an institute" checklist**: written terms, refund policy, definition of placement, licensed tool access, verifiable alumni. Plus a **free-path vs paid-path comparison**. |
| 4 | Track confusion: verification has the most openings, design leans towards M.Tech ([Scaler](https://www.scaler.com/blog/vlsi-roadmap/), [Beincareer](https://beincareer.com/vlsi-semiconductor-careers-india-2026/)) | **Track chooser quiz** (RTL / DV / PD / analog / DFT / fab technician / OSAT) that leads to a **roadmap with checkboxes saved in localStorage** and exportable as JSON. |
| 5 | M.Tech vs job, GATE, and eligibility quirks (EE into M.Tech VLSI) ([Careers360 Q&A](https://www.careers360.com/question-i-have-done-btech-in-ee-given-gate-paper-in-ece-but-lower-nit-doesnt-allow-btech-ee-in-mtech-vlsi-what-are-some-private-college-where-i-can-do-mtech-vlsi)) | **M.Tech decision tree** plus a **comparison table** of M.Tech VLSI programmes (fees, eligibility branches, GATE paper), each row sourced and dated. |
| 6 | Need a portfolio (ALU/FIFO/UART, UVM project) ([ChipXpert](https://chipxpert.in/vlsi-career-roadmap-ece-freshers-2026/)) | **Graded project idea bank** per track, each with the free tools it needs and a "tape-out path" tag (C2S shuttle via faculty, Tiny Tapeout). |
| 7 | Salary opacity: ₹3 LPA to ₹30 LPA claims ([Futurense](https://www.futurense.com/blog/vlsi-engineer-salary-in-india), [Glassdoor TI](https://www.glassdoor.co.in/Salary/Texas-Instruments-Salaries-E651.htm), [upGrad](https://www.upgrad.com/blog/qualcomm-salary-in-india/)) | **Salary range table**, product vs services vs fab technician, each row with source, date and "self-reported/estimate" tag. Never a single number. |
| 8 | Which companies hire freshers, in which roles and cities; aggregator noise (42 vs 13,267) ([Glassdoor](https://www.glassdoor.co.in/Job/india-fresher-vlsi-jobs-SRCH_IL.0,5_IN115_KO6,18.htm), [Jooble](https://in.jooble.org/jobs-vlsi-fresher/New-Delhi)) | **Company directory**: segment (design / EDA / services / fab / ATMP-OSAT), city, entry roles, intern and fresher programme names, **official careers URL only**, last verified. Filterable and searchable. |
| 9 | New manufacturing route for diploma holders (Micron apprentice: CGPA 6.5, ₹18k stipend, official portal only) ([DiplomaWallah](https://diplomawallah.in/micron-technology-technician-apprentice-recruitment-2026)) | **Fab/OSAT pathway** for diploma and B.Sc students, with an eligibility checker and a scam warning ("apply only on the official portal"). |
| 10 | Talent "shortage" vs few openings ([Business Standard/TeamLease](https://www.business-standard.com/industry/news/india-s-chip-industry-to-face-shortage-of-300-000-professionals-by-2027-124061100186_1.html), [Communications Today/Endiya](https://www.communicationstoday.co.in/indias-semiconductor-push-faces-key-manufacturing-gap-despite-design-strength/)) | **"Where the demand actually is" explainer** that splits design vs fab demand by sourced figures. |
| 11 | DLI ownership lock-in (3 years after final payout) clashes with foreign VC ([BharatNama](https://bharatnama.substack.com/p/57-why-is-indias-best-chip-design), [The Ken](https://the-ken.com/story/india-wants-a-chip-design-hub-without-the-founders-who-can-make-it-happen/)) | **DLI eligibility checker plus a "what-if" ownership simulator** (enter cap table and planned round, see the DLI consequence). Shows the caps (₹15 cr / ₹30 cr). |
| 12 | Convoluted application, slow disbursement ([IMPRI](https://www.impriindia.com/insights/semiconductor-design-linked-incentive/), [ToppersNotes](https://toppersnotes.co/current-affairs/blog/govt-clears-12-indian-startups-for-incentives-under-chip-design-plan-xWrY)) | **DLI application document checklist plus a milestone tracker** (localStorage). A **sanctioned vs disbursed** stat card with date and source. |
| 13 | No funding mechanism after the first chip; the capital ladder is unclear ([EE Times](https://www.eetimes.com/semicon-india-2026-startup-mitra-sheds-light-on-early-stage-silicon-startup-funding/)) | **Founder capital ladder map** by stage: ChipIN EDA → DLI → Startup Mitra / Synopsys credits → seed VCs → RDI fund. Each node shows eligibility and a link. |
| 14 | EDA and tape-out cost, MPW access ([Entrepreneur India](https://india.entrepreneur.com/starting-a-business/how-indian-startups-are-etching-semicon-dreams/472834), [StartupWire](https://www.startupwire.in/post/indias-semiconductor-ecosystem-moves-toward-scale-eda-tools-chip-design)) | **Tape-out route comparator**: SCL 180 nm via ChipIN (quarterly), Tiny Tapeout, international MPW (cost range with source). Plus a **shuttle and deadline calendar** (.ics export). |
| 15 | Policy churn (DLI 2.0 draft, ISM 2.0, 18% GST on test chips, no procurement preference) ([StartupWired](https://startupwired.com/2026/05/21/indian-chip-startups-fear-new-policy-may-hurt-growth/), [BharatNama](https://bharatnama.substack.com/p/57-why-is-indias-best-chip-design)) | **Dated policy change log** per scheme card ("what changed, when, source"). RSS/JSON feed from the static build. |
| 16 | Packaging and testing bottleneck after tape-out ([Seafund](https://seafund.in/article/india-semiconductor-ecosystem-2026/)) | **OSAT/test-house directory** on the project map, filtered to "accepts startup or low-volume work" where sourced. |

### Inferences
- **The "why us" in one line:** every number has a source and a date, eligibility is checked against *your* situation in the browser, and nobody is selling a course. Vendor blogs (Futurense, GUVI, Entri, ChipEdge) offer none of this, and they dominate search results today.
- Features that need **no backend**: lookups, checkers, simulators, roadmaps with localStorage progress, .ics calendars, and a JSON data file updated through open-source pull requests (each with a `last_verified` field).
- Features to **avoid** as static: live job listings (stale within weeks, scam risk), DLI application status (private), and salary crowdsourcing (needs moderation and a backend).

### Gaps
- Not validated with real users: the feature priority above is inferred from documented pain points, not from user interviews or surveys.
- The C2S institution list, DLI document requirements, and ChipIN shuttle cutoff dates still need sourcing from official portals (c2s.gov.in, chipin.cdac.in, meity.gov.in) before features 1, 12 and 14 can ship with real data.
- An interview question bank (a common student ask) could not be grounded in sourced material in this pass.
