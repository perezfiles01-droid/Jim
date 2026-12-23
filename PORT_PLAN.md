# Plan: Bank-wide Oversight in the developers' source code

Status: **approved 25 Nov 2026. Phase 1 done (their code builds, 0 errors, 316 existing lint warnings, no tests). Phase 2 done (colour tokens and Arial; SectionBand compact; Breadcrumb; DepartmentTreeFilter; useLinkedState; Table tree mode, fixed body height and hidden footer; DropdownField tickAll). Phase 3 done (all mock data in services/mock/reportMockData.ts; report renders pixel-identical). Phase 4 done (overview with filters, results and Fluent grouped bar chart; five cards with full numbers; breadcrumb breakdowns with tree tables, tree filter, result tiles and totals that reconcile with the cards; Comparison, Trend and Physical sections removed from the overview; shareable links). Phase 5 done (fits the window below the host header with proportional scaling at any size, no page scroll; chart and tables fill the remaining space; solid sidebar icons, labels do not wrap; light blue department list; Import data segmented with People and training, shown to site owners only). Phase 6 done: version 1.0.0.4, full build passes (0 errors, 316 existing warnings), 24 browser checks pass, CHANGES.md added. Delivered to Drive: UtilizationReport-src.zip (id 1DuWfciVw18nE-FWMzte_JkgciSIfbJeB) and edrms-utilization-report.sppkg (id 1xjZt497GKJSrvHRDI3Oqj1EKEn5nTcbS). Work copy and a harness live in the session scratchpad only.**

Decisions (the recommendations, accepted by the requester):
1. The Physical counterparts section is removed from the overview, to match the
   current design.
2. The tree tables extend the developers' own `Table`.
3. The mock data is kept in full, in the one file.
4. Their SPFx 1.24 and React 18 are kept.
5. Hand-over is a zip and the `.sppkg`, with a list of the changes.

**Authorship rule (the requester's):** the result must read as the developers' own
work. Comments, file notes, commit text, change lists and generated files carry
no mention of AI or of any assistant, and no generated-by footers. Code comments
follow the developers' existing style.

Read `DEV_SOURCE_GUIDELINES.md` (the rules) and `BRANDING.md` (colours, fonts and
icons) alongside this.

## 1. The developers' code, as received

- **Where it is:** Google Drive of perezfiles01@gmail.com, file
  `UtilizationReport 1.zip` (274 MB with `node_modules`). Drive file id
  `1nl_cqrO09NCSSFDz79nOyDpwXWTQOkQ5`.
  - It is **not** in this GitHub repository, because the repository is public.
  - Unpacked without `node_modules` and the build folders, it is 198 files,
    5.4 MB.
- **Stack:**
  - SharePoint Framework 1.24 (rc) and Heft
  - React 18.3, TypeScript 5.8
  - ESLint 9 with the SPFx React profile, and no Prettier config
  - Node 22.19
- **Fluent UI is already in use:**
  - `@fluentui/react` v8: Callout, Panel, TooltipHost
  - `@fluentui/react-charting`: DonutChart, bar charts in `shared/charts/ValueBar`
    and the trend section
  - `@fluentui/react-icons`
  - `@fluentui/react-components` v9 is installed
- **Layout of `src/webparts/edrmsUtilizationReport/`:**

| Folder | Holds |
| --- | --- |
| `EdrmsUtilizationReportWebPart.ts`, `components/EdrmsUtilizationReport.tsx` | Entry point and the report shell |
| `components/layout/` | `ReportSidebar`, `MainContent` |
| `components/dashboards/BankWide/` | `BankWideContent`, `logic/createBankWideEngine`, and `components/` (KPI cards, the drilldowns for Sites, Users, Documents and Records, the drill panel, the unit table, comparison, trend, physical counterparts) |
| `components/dashboards/Department/` | Department Insights |
| `components/sections/BankWide/` | The page sections: Overview (band, KPI cards and drilldown), Comparison, Declaration Trend, Physical Counterparts |
| `components/shared/` | `SectionBand`, `Table`, `DropdownField`, `SegmentedControl`, `ImportPanel`, `charts/`, `behavior/` (DOM helpers such as PDF and table export and the custom select), `ReportErrorBoundary` |
| `hooks/` | `useReportData`, `useSidebarState`, `useReportTools`, `useReportBehavior`, `useReportCanvas` |
| `services/` | `MockReportService` (behind `IReportService`), `BankWideReportService`, `ReportServiceError`, `mock/` |
| `IOC/` | `ReportContainer` (swaps the mock for a real API service), `createDashboardEngine` |
| `models/` | `IBankWideData`, `IBaseData`, `IReportService`, `IDashboardEngine`, `ReportTypes` |
| `constants/` | `BankWideEnum` (the card keys) |
| `styles/` | 28 numbered partials, `_00-shell-shared` to `_27-sharepoint-layout` |
| `utils/` | `baMath`, `downloadFile`, `syncReportBreakpoints`, `createReportEnvironment` |

  There is also `src/Common/` (fetch service, config, message component) and
  `src/Services/` (a base service for the Bank-wide API).
- **Mock data today is spread across 9 files:**
  - `createBaseMock` (781 lines)
  - `createBankWideMock` (541)
  - `createDepartmentMock` (579)
  - `departmentProfileFilterData` (9,301)
  - six `generators/`
- **Code style to copy:**
  - two-space indent, single quotes in components, semicolons, trailing commas
  - `I`-prefixed interfaces
  - a folder per component with `index.ts` and `*.module.scss`
  - JSDoc one-line summaries
  - `React.memo` for content components

## 2. What changes: current design → their code

Each line keeps their folder and naming. "Reuse" means their existing component is
kept and extended rather than replaced.

| # | Feature in the approved design (web part 1.0.80 / Floot) | Where it goes in their code | How |
| --- | --- | --- | --- |
| 1 | Slim header: title with an (i) for the description, Data as of, Import data, Export | `shared/SectionBand` | Reuse. Add a `slim` prop and move the description into a Fluent `TooltipHost`. |
| 2 | Five KPI cards with full numbers (no "54k"); compact row while a breakdown is open | `dashboards/BankWide/components/BankWideKpiCards` | Reuse. Format with full thousands; add the compact state. |
| 3 | Breadcrumb "Bank-wide Overview › {card}" as the only way back; clicking the open card no longer goes back | New `shared/Breadcrumb` (reusable), used in `BankWideDrillPanel` | New shared component. Remove the toggle-back in `BankWideContent.handleSelectKpi`. |
| 4 | Breakdown titles match the card names | `BankWideDrillPanel` and the drilldowns | Titles taken from one map in `constants/BankWideEnum`. |
| 5 | Tree tables: Department → office → site (Sites, Documents, Records, Physical); Department → office (Users) | `shared/Table` | Reuse. Add an optional tree mode (expandable rows, level indent, totals row) so every drilldown uses one table. If their `Table` cannot carry it cleanly, use Fluent `DetailsList` with groups instead (to decide in phase 2). |
| 6 | Department tree filter: dark department bars, office bars, light site rows, search, Select all that unticks everything, chips for part-ticked departments | New `shared/DepartmentTreeFilter` (reusable) on Fluent `Callout`, the same base as their `DropdownField` | New shared component, used by all five breakdowns. |
| 7 | Overview department filter with Select all, same colours, departments only | `shared/DropdownField` | Reuse. Add multi-select with Select all. |
| 8 | Overview filters (Display, Show # Months, Count by, View, Report type) and the graph that fills the rest of the screen | `sections/BankWide/BankWideOverviewSection` with `shared/SegmentedControl`; chart in `shared/charts` | Reuse SegmentedControl. Chart on `@fluentui/react-charting` (GroupedVerticalBarChart), height fitted to the space left. |
| 9 | Removed sections: Comparison, Records declaration trend, the bar charts beside the tables, "Sites by department / office / RM / RO" | `BankWideContent` | Stop rendering them. The files are kept, unused, as in the current design, so they can come back. |
| 10 | Physical counterparts section | `BankWideContent` | **To confirm:** the current design has no separate physical section on the overview (Physical is a card and breakdown). |
| 11 | One-screen layout: the report fills the screen below the SharePoint header, scales with the window (laptop proportions on any monitor), no page scroll, tables scroll inside their box | `hooks/useReportCanvas` with `utils/syncReportBreakpoints` | Reuse their canvas hook; add the fit logic (start position, zoom by height and width, refit after SharePoint lays out). |
| 12 | Smooth sidebar: labels fade, no wrap, no text highlight, one refit at the end | `layout/ReportSidebar`, `hooks/useSidebarState` | Reuse. |
| 13 | Solid sidebar icons | `layout/ReportSidebar` | Use Fluent `@fluentui/react-icons` Filled icons where one matches (Target, Grid, ChartMultiple, TextBulletList, Clock, Archive); else the current SVGs. |
| 14 | Shareable links: the address holds the open view and every filter; an invalid link opens the default view | New `hooks/useLinkedState` (reusable) | New hook, used in place of `useState` for each filter. |
| 15 | Import data, segmented, with one section "People and training"; Owners only; no sign-in | `shared/ImportPanel` (Fluent `Panel`) | Reuse. Add sections and the People and training template, check and history. Permission check from the web part context. |
| 16 | ADB branding: ADB Blue sidebar, Medium Blue panels and headers, Pale Blue background, Arial, blue status dot; yellow selected highlight and orange Records kept | `styles/_00-shell-shared.scss` and the partials | One set of SCSS variables (colour tokens) at the top of `_00-shell-shared`, used everywhere. No hex values scattered in components. |
| 17 | Labels: "Active Users", "Inactive Users" (180 days only in the (i)) | Users drilldown | Text change. |
| 18 | Site list (73 sites with Department → Division → Site, Location 1 and 2, as `Utilization_Report_Dropdown.xlsx`) | Mock data (section 3) | Data. |

## 3. Mock data: one file

As instructed, every sample figure for the whole report goes in **one file**:
`services/mock/reportMockData.ts`.
- **What it absorbs:** today's `createBaseMock`, `createBankWideMock`,
  `createDepartmentMock`, `departmentProfileFilterData` and the six generators.
  Plain data and any small generator functions sit together in it.
- **Who reads it:** only `MockReportService`. Components never import it, so
  swapping in the real API service in `IOC/ReportContainer` stays a one-line
  change.
- **The 9,301-line department profile data:** it moves in as it is, unless the
  requester agrees to trim it. See open question 3.

## 4. Order of work

Each phase ends with a working build and a screenshot for the requester, and
nothing moves to the next phase without approval.

1. **Set up.**
   - Unpack and install their dependencies.
   - Confirm `heft build` and `heft test` pass unchanged, as the baseline.
2. **Shared pieces.**
   - Colour tokens and Arial.
   - The new shared components: `Breadcrumb`, `DepartmentTreeFilter`,
     `useLinkedState`.
   - Extend `Table` (tree mode), `SectionBand` (slim) and `DropdownField`
     (Select all).
3. **Mock data.** Merge into `reportMockData.ts`; the report renders as before.
4. **Bank-wide Oversight.** Features 1 to 17, one breakdown at a time: Sites,
   Users, Documents, Records, Physical.
5. **Layout and polish.** One-screen fit, sidebar, icons, Import data.
6. **Checks.**
   - Lint clean, `heft build` and `heft test` pass.
   - A browser test of every card, breakdown, filter, link and the sidebar,
     with no errors.
   - Screenshots against the current design.
   - Package the `.sppkg`.

**Department Insights is not in scope.** The client has not given mockups or the
exact layout and information they want. It stays as the developers have it.

## 5. Delivery

- The ported code is delivered as a zip (and the built `.sppkg`) to the
  requester's Google Drive. It is **not** pushed to the public GitHub repository.
- This plan and the guidelines live in the repository. They contain no
  developer code.

## 6. Open questions for the requester

1. **Physical counterparts section** (feature 10): remove it from the overview to
   match the current design, or keep it?
2. **Tree table** (feature 5): extend their own `Table` (recommended, keeps one
   table everywhere), or switch the breakdowns to Fluent `DetailsList`?
3. **Mock data size:** the department profile data is 9,301 lines. Keep it all in
   the single file, or trim it to the 73 sites the report uses?
4. **Version line:** keep their SPFx 1.24 rc and React 18 (recommended, it is
   their code), rather than our 1.23 and React 17.
5. **Hand-over:** do the developers want the result as a zip, or as a patch
   against their code, so they can see each change?

- 1.0.0.7 (25 Nov 2026): no blank strip below the Bank-wide chart and tables when fitted to the screen.
- 1.0.0.8 (25 Nov 2026): report fits with the space SharePoint shows below it, so the page does not scroll; chart keeps room for its legend so department names are not cut off.
- 1.0.0.9 (25 Nov 2026): when fitted to the window on a site page, the report hides what SharePoint shows below it (other sections, footer, margins) and fills to the bottom of the screen. Chosen by the requester: always, on any page. Restored while editing.
- 1.0.0.10 (25 Nov 2026): Bank-wide cards match the prototype (bold title, figure, View breakdown on its own line); (i) descriptions open below the icon via new shared InfoTip.
- 1.0.0.11 (25 Nov 2026): Bank-wide filter bar matches the prototype (labels beside controls, yellow selection, Report type as multi-select buttons).
- 1.0.0.12 (25 Nov 2026): filter bar keeps its layout when the department list opens; Report type multi-select only when Show # Months is 1; filter text not selectable.
- 1.0.0.13 (25 Nov 2026): at 1 month only Documents, Records and Physical combine; Sites and Users alone; longer periods one type.
- 1.0.0.14 (25 Nov 2026): Filtered results match the prototype (title above, five even boxes, (i) descriptions).
- 1.0.0.15 (25 Nov 2026): chart matches the prototype (legend by title, description, axis titles, round steps, no bar figures); department labels kept straight at the requester's request.
- 1.0.0.16 (25 Nov 2026): cards in the breakdown view match the prototype (title left, figure and (i) right, open card yellow). Drive keeps only the current pair plus the previous version as "(old)"; older ones go to the bin (requester, 25 Nov 2026).
- 1.0.0.17 (25 Nov 2026): open card yellow without the dark blue outline.
- 1.0.0.18 (25 Nov 2026): breakdown view matches the prototype (white filter panel, labels beside controls, Export table to Excel, larger list rows, (i) on results, tighter breadcrumb).
- 1.0.0.19 (25 Nov 2026): department list in the breakdown opens inside the report under the box, as wide as the box, scaling with the report (as the prototype).
- 1.0.0.20 (25 Nov 2026): breakdown result boxes of equal width and height (as the prototype).
- 1.0.0.21 (25 Nov 2026): breakdown table matches the prototype (blue header row, column lines, banded rows, sorted largest first, no search box, single Export table in the filter bar).
- 1.0.0.22 (25 Nov 2026): compact table rows so more departments show at once; no sort arrow in the header (as the prototype).
- 1.0.0.23 (25 Nov 2026): Documents, Records and Physical breakdowns use the prototype boxes and columns; sample storage and file formats added to the mock data file.
- 1.0.0.24 (25 Nov 2026): breakdown "Previous month" splits each measure into the previous and current month (grouped header, as the prototype); months follow the last data refresh date; export headers carry the month; result boxes stay on the current month.
- 1.0.0.25 (25 Nov 2026): breakdown filters kept per card (Date Range and Department); opening another card no longer carries the last card's filters or resets to the overview after a department choice; returning to a card restores its filters.
- 1.0.0.26 (26 Nov 2026): "Data as of" dot ADB light blue as the prototype; "Import data" button renamed "Import"; all tooltips larger and high contrast (ADB Blue, white 14px).
- 1.0.0.27 (26 Nov 2026): the page address keeps every filter (overview and each card) after leaving that view; a link copied from anywhere reopens them all.
- 1.0.0.28 (26 Nov 2026): breakdown breadcrumb replaced by a heading row inside the blue frame (name left, "Back to overview" right), option D of the placement mockups.
- 1.0.0.29 (26 Nov 2026): requester preferred option C: heading row removed; "Back to overview" button now opens the white filter bar.
- 1.0.0.30 (26 Nov 2026): sidebar shows the full report name and page names, wrapping to two lines instead of "...".
- 1.0.0.31 (26 Nov 2026): card text and both Filtered results areas cannot be selected or copied, like the filter bars.
- 1.0.0.32 (26 Nov 2026): breakdown Excel export follows the table (same columns incl. months, table order, indented offices/sites, total row), ADB-styled with header filters; adds xlsx-js-style and utils/styledExcel.ts.
- 1.0.0.33 (26 Nov 2026): "Table size" control above the breakdown table (smaller/larger, Fit all, Reset); new shared TableZoom component.
- 1.0.0.34 (26 Nov 2026): table controls moved into the filter bar as icon buttons (option A); adds Expand all / Collapse all; Fit all works in one click; no empty row above the table.
- 1.0.0.35 (26 Nov 2026): breakdown Department list redesigned (option A, blue style, white ticks, no counts); overview Department list as wide as its box; department names not underlined.
- 1.0.0.36 (26 Nov 2026): report fits laptop screens with no inner scrollbar (shrinks up to 15% if content overflows); green sidebar bar removed.
- 1.0.0.37 (26 Nov 2026): Department list scrolls inside itself within the report (page never grows); footer removed.
- 1.0.0.38 (26 Nov 2026): Export to PDF and PowerPoint works (was console only); PowerPoint uses the ADB IT Department template and palette.
- 1.0.0.39 (26 Nov 2026): overview chart shows one column per month or year when Show # Months/Years is above 1; tables cannot be copied.
- 1.0.0.40 (26 Nov 2026): PowerPoint export without the Key points box; open card highlighted in yellow; each breakdown on one slide.
- 1.0.0.41 (26 Nov 2026): fixed the report jumping between two sizes after choosing 6 or 12 months on laptop screens.
- 1.0.0.42 (26 Nov 2026): overview chart scrolls sideways past 10 departments; all tables sorted A to Z by default with visible sort arrows.
- 1.0.0.43 (26 Nov 2026): permanent guard against the report bouncing between two sizes; chart axis and Department title fixed while scrolling; third click on a heading returns to default order; exports show all departments.
- 1.0.0.44 (26 Nov 2026): table controls taken off the screen and kept as an enhancement for later (components remain; wiring saved in Drive, folder "EDRMS report - saved enhancements").
- 1.0.0.45 (26 Nov 2026): Department list exactly as wide as its box.
- 1.0.0.46 (26 Nov 2026): chart legend kept on one row beside the title (shorter labels), following the department scroll when it does not fit.
- 30 Nov 2026: Floot and the prototype web part now run the same 1.0.0.46 build. Floot home page (components/EdrmsDevReport) loads the compiled report from Floot storage; the old 1.0.58 rebuild stays unused in components/EdrmsReportPage. Prototype package EDRMS_Utilization_Report_SharePoint_2026-10-07.sppkg (the App Catalog file name, kept so it replaces in place) is the 1.0.0.46 source built under the old prototype IDs (solution d5e2f0e0, web part 4903cf15), version 1.0.81.0 (above the 1.0.80 last in the catalog). For each new dev version, rebuild both the same way.
- 1.0.0.47 (30 Nov 2026): Users breakdown "Active Users" means still employed (HR list Is Active) and "Inactive Users" people no longer active; tooltips and the Users drilldown wording changed to match. Floot and the prototype web part (1.0.82, App Catalog file EDRMS_Utilization_Report_SharePoint_2026-10-07.sppkg) rebuilt from the same source.
- 1.0.0.48 (1 Dec 2026): Bank-wide breakdown result boxes follow the Date Range (Previous month shows that month's figures, labelled with the month); sample previous-month figures differ from current for every measure (BREAKDOWN_PREVIOUS_MONTH_FACTORS). Floot and the prototype web part (1.0.83) rebuilt from the same source.
- 1.0.0.49 (1 Dec 2026): Active Users wording follows the client's definition (confirmed 1 Dec): people who opened, edited or uploaded a file on an EDRMS site in the selected period (Purview); Inactive Users = approximate headcount minus active. Replaces the 1.0.0.47 "still employed" wording. Floot and the prototype web part (1.0.84) rebuilt.
- 1.0.0.50 (1 Dec 2026): breakdown month shown once under "Filtered results" instead of on each box label, so the ADB Users boxes keep their height and the cards above no longer reflow between months; Active Users (i) reads "...in the last 180 days". Floot (JS and CSS) and the prototype web part (1.0.85) rebuilt.
- 1.0.0.51 (1 Dec 2026): Active Users (i) back to "Opened, edited or uploaded a file on an EDRMS site in the selected period" (no 180 days, at the requester's word). Floot and the prototype web part (1.0.86) rebuilt.
- 1.0.0.52 (1 Dec 2026): Department Insights moved under "For future release", above Project Insights, and disabled. Floot and the prototype web part (1.0.87) rebuilt.
- 1.0.0.53 (1 Dec 2026): Import moved to the bottom of the sidebar ("Import files", styled like Export); import panel has one section per manual file (Department list, Division list, Site list, Headcount HR list, Completed training Cornerstone); Fluent layer host no longer hidden by the fit-to-screen code, so the panel shows. Floot (JS and CSS) and the prototype web part (1.0.88) rebuilt.
- 1.0.0.54 (1 Dec 2026): Import panel follows the client's three files and their own column names: Site list (VLOOKUP SITE tab: URL, Department, Division, Production), HR All Users list (Email Id, Is Active, Department, Division), eTraining completion (Cornerstone columns). Checks every sheet and the first 15 rows for the header. Department list and Division list uploads removed (the site list covers them). Floot and the prototype web part (1.0.89) rebuilt.
- 1.0.0.55 (2 Dec 2026): Bank-wide filters split by what they change (Mockup A). Department and Count by move into the Filtered results panel (results and chart); Report type, Display, Show # and View move into a row in the chart card (chart only). Result boxes show "of X bank-wide" when some departments are chosen. Floot and the prototype web part (1.0.90) rebuilt.
- 1.0.0.56 (2 Dec 2026): Display (Month/Year) moves up to the Filtered results panel beside Department and Count by (results and chart); the scope line adds the period. Prototype web part 1.0.91 rebuilt; Floot still on 1.0.0.55 (upload blocked, to redo).
- 1.0.0.57 (3 Dec 2026): the breakdown filter bar no longer has "Back to overview"; a home icon before the "Bank-wide Oversight" title (while a card is open) goes back to the overview (client request; requester chose Mockup A). Prototype web part 1.0.92. Floot not updated.
- 1.0.0.58 (7 Dec 2026): header "Last updated <date>" (date only) instead of "Data as of"; a date line under each card (Sites, Documents, Records, Physical daily; ADB Users monthly); ADB Users breakdown boxes show their own dates (headcount and training monthly, active users daily, inactive at month end); left nav "Bank-wide Oversight" resets to the default view. Sample dates until the backend exposes load dates. Prototype web part 1.0.93. Floot not updated.
- 1.0.0.59 (7 Dec 2026): card date beside the figure (option A); (i) on "Last updated" explaining it; ADB Users boxes aligned (figure and (i) centred, date under the label) and inactive users daily (updates with active users); (i) texts say active, inactive, completed training and completion rate count only people in the approximate headcount (HR list); chart scrollbar starts after the fixed axis; left nav click on the default view no longer redraws. Prototype web part 1.0.94. Floot not updated.
- 1.0.0.60 (7 Dec 2026): per-card dates removed from the cards and the ADB Users boxes; one "Last updated" date stays, and each (i) says daily or monthly. Prototype web part 1.0.95.
- 1.0.0.61 (7 Dec 2026): "Last updated" becomes "Data up to <date>" (the cut-off date); (i) rewritten. Prototype web part 1.0.96.
- 1.0.0.62 (7 Dec 2026): "as of <month>" on the 3 monthly ADB Users boxes. Prototype web part 1.0.97.
- 1.0.0.63 (7 Dec 2026): left menu works like the home icon (filters kept); shorter "Data up to" (i). Prototype web part 1.0.98.
- 1.0.0.64 (9 Dec 2026): refresh opens the default view; copied links still restore their view. Prototype web part 1.0.99.
- 1.0.0.65 (11 Dec 2026): house icon always shown. Prototype web part 1.0.100.
- 1.0.0.66 (14 Dec 2026): Import files panel like the Board Meeting upload panel. Prototype web part 1.0.101.
- 1.0.0.67 (14 Dec 2026): Records and Physical "Live" / "as of" lines; Declaration Rate at the weekly scan. Prototype web part 1.0.102.
- 1.0.0.68 (14 Dec 2026): export loading screen (PDF and PowerPoint). Prototype web part 1.0.103.
- 1.0.0.69 (14 Dec 2026): export progress box, report usable during export (off-screen capture). Prototype web part 1.0.104.
- 1.0.0.70 (14 Dec 2026): PowerPoint card slides show Current and Previous month side by side. Prototype web part 1.0.105.
- 1.0.0.71 (14 Dec 2026): spinner on the Export button instead of the progress box. Prototype web part 1.0.106.
- 1.0.0.72 (15 Dec 2026): sidebar icons match the developers (Board, Diamond, bulleted list). Prototype web part 1.0.107.
- 1.0.0.73 (15 Dec 2026): Documents breakdown boxes show "as of <last documents scan>". Prototype web part 1.0.108.
- 1.0.0.74 (15 Dec 2026): nothing in the report can be selected or copied (new hooks/useNoCopy.ts). Prototype web part 1.0.109.
- 1.0.0.75 (15 Dec 2026): PDF export the same on any screen; chart never split. Prototype web part 1.0.110.
- 1.0.0.76 (15 Dec 2026): HR All Users list upload updates the report (browser only; new services/uploads/hrUpload.ts). Prototype web part 1.0.111.
- 1.0.0.77 (15 Dec 2026): eTraining completion upload updates the report (matched to the HR upload by email). Prototype web part 1.0.112.
- 1.0.0.78 (15 Dec 2026): site list upload replaces the sample sites (UAT left out; Active = Total). Prototype web part 1.0.113.
- 1.0.0.79 (15 Dec 2026): department and division list upload (expected columns). Prototype web part 1.0.114.
- 1.0.0.80 (16 Dec 2026): Training Completion Rate against staff only. Prototype web part 1.0.115.
- 1.0.0.81 (16 Dec 2026): combined HR and training list upload; tooltips updated. Prototype web part 1.0.116.
- 1.0.0.82 (16 Dec 2026): total row fixed at the bottom of breakdown tables. Prototype web part 1.0.117.
- 1.0.0.83 (16 Dec 2026): ADB Users table first column "Departments". Prototype web part 1.0.118.
- 1.0.0.84 (18 Dec 2026): MDM department and division mapping in uploads and sample data. Prototype web part 1.0.119.
- 1.0.0.85 (18 Dec 2026): all 36 MDM departments in the sample. Prototype web part 1.0.120.
- 1.0.0.86 (20 Dec 2026): sample on the 42 production sites. Prototype web part 1.0.121.
- 1.0.0.87 (20 Dec 2026): ADB Users sample from HR and Training counts. Prototype web part 1.0.122.
- 1.0.0.88 (21 Dec 2026): Department list and Division list imports (separate files) with permanent EDRMS IDs, Active column, locked current columns checked on upload, complete current list on download. Prototype web part 1.0.123.
- 1.0.0.89 (21 Dec 2026): downloaded department and division lists locked and greyed in Excel (sheet protection, Active Yes/No dropdown). Prototype web part 1.0.124.
- 1.0.0.90 (21 Dec 2026): Filtered results Users box adds up the headcount, matching the ADB Users card. Prototype web part 1.0.125.
- 1.0.0.91 (21 Dec 2026): overview chart only departments with data for site-based types; PDF chart paging (about 10 departments per page, own axis). Prototype web part 1.0.126.
- 1.0.0.92 (22 Dec 2026): active MDM units only; Active Users from IsActive; training over everyone; import files with database column names and MDM type. Prototype web part 1.0.127.
- 1.0.0.93 (22 Dec 2026): nothing under an expired department or division is counted (headcount 12,296). Prototype web part 1.0.128.
- 1.0.0.94 (22 Dec 2026): level-3 units not counted (headcount 12,292). Prototype web part 1.0.129.
- 1.0.0.95 (23 Dec 2026): EDRMS Sites counts production and test sites (104 = 42 + 62); Site list and HR and training list imports get "Download the current list" with the key column locked (URL and Site Name; Email Id), Site list adds GoLiveDate and HandoverDate. Prototype web part 1.0.130.
- 1.0.0.96 (23 Dec 2026): PDF and PowerPoint exports hold any number of departments (same scale, repeated headers, page numbers, shared chart axis). Prototype web part 1.0.131.
- 1.0.0.97 (23 Dec 2026): PDF header drawn once at full width on any screen size; exports no longer come out empty when the report resizes; total row readable in every exported table. Prototype web part 1.0.132.
