# Utilization Report source register

Every data source for the Utilization Report is listed here, whether or not
its file is in the repo yet. **Check this register before saying a figure has
a source or has none.**

Rules:

- A raw file goes in `sources/<tenant>/`, named `<what>_<YYYY-MM-DD>.<ext>`
  with the date it was exported. Do not edit raw files; derived files say so.
- Every file gets a row below: what it holds, its row count and the columns
  that matter, each counted (filled rows), not assumed from the header.
- A source we know exists but do not hold is listed under **Missing**, with
  who has it. A source that is listed but not in the repo cannot be relied on.
- The older `evidence_*.csv` files stay at the repo root because `STATUS.md`
  and the checks cite them by path. They are registered here as well.

## WHERE EVERY SOURCE FILE IS (start here)

**Main home for every current file: Google Drive folder "R2026.4 Utilization Report"** (id `1GOXO_dkq9tsUhlWTSCli1rewONrdpS6a`, https://drive.google.com/drive/folders/1GOXO_dkq9tsUhlWTSCli1rewONrdpS6a). It holds the four production client files (site list, HR list, Cornerstone, Dropdown sample), the design workbook, decks, the developers' pair and the prototype .sppkg. Its file table with Drive ids is in `DISCUSSION_LOG.md` section 1. Anything below that points at a file in this repo is a copy; Drive wins.

| Kind | Where | What is there |
|---|---|---|
| Test tenant system exports | this repo, `sources/test/` and Drive folder below | Cloud Governance Workspace report, M365 site usage, M365 activity user detail, Entra users |
| Production client manual files (personal data) | **Google Drive only**, folder "EDRMS report - source files" (id `1W_U5oNIkt7WlCRKn7JYTJzWBhRUxsBzh`), subfolder "Production - client manual files" (id `1NrUkvxWodLebdPawk1rvxVx9VfBuZjKi`) | HR All Users (xlsx, AP pivot xlsx and csv), Cornerstone training, Knowledge check, Utilization Report Dropdown (site list with divisions), Declared Records Merged |
| Anonymised samples of those production files | this repo, `sources/production/samples/` | First 15 rows of each, real column headers, names and emails replaced by codes, document titles and folder paths removed. Use these to see the columns and example values |
| Old database design (superseded 30 Nov 2026) | Drive subfolder "Old database design (superseded)" (id `1o2Lb9B5jqQ6JFo0QBA71CgiD_trOLEA2`) | Database_Design_12.03.xlsx. The 26 Nov deck is not uploaded (too large from a session) |
| Current database design | this repo, `EDRMS_Utilization_Report_Database_Design_2026-11-30.xlsx` | Draft from report 1.0.0.46 |
| Practice PostgreSQL database | Floot project "EDRMS Reporting Database Admin" | All design tables, loaded with the client files anonymised |

Since 2 Dec 2026 `Number_of_Participant_and_Completion.xlsx` and `EDRMS Declared Records Merged.xlsx` are in the R2026.4 folder. Still not in Drive: `EDRMS_Utilization_Reports_Database_Design.pptx` (4.5 MB).

### Columns the report (1.0.0.46) needs from each system export (decided 30 Nov 2026)

| Source | Columns used | Not needed |
|---|---|---|
| Cloud Governance Workspace report | ID, URL, Name, EDRMS Site Type, Department, Status, Last Active Time, Created Time, Primary Business Owner, Storage Used (GB) | the other ~93; Division and Site URL are empty |
| M365 SharePoint site usage | Site Id (joins to CG ID), File Count, Storage Used (Byte), Report Refresh Date | Site URL is empty; sharing, link and page columns |
| M365 SharePoint activity user detail | User Principal Name, Viewed Or Edited File Count (active if above 0), Last Activity Date, Report Refresh Date | the rest. No site column, so active users are bank-wide or by HR department only |
| Entra users | **Not needed.** Only 11 columns, no department. HR list covers headcount and department | |
| Records table (drm-npr) | SiteUrl, CreatedDate, CreatedBy, LibraryName, IsDeleted, EDRMSMeta (HasPhysical), FileMeta (FileType) | Title, FolderPath |

## Held in the repo

| File | Tenant | Exported | Rows | What it gives the report |
|---|---|---|---|---|
| `evidence_CloudGovernance_WorkspaceReport_2026-08-14.csv` | Test (7rkd12) | 14 Aug 2026 | 1,209 | Site list and Department (1,133 filled). **Site name: `Name` is the site title, filled 1,209 of 1,209, differs from the URL name on 1,135; join on `URL`.** Not yet compared with the live SharePoint title. **Division 0 filled, Region 0 filled.** Geo Location is almost all "Asia-Pacific" |
| `sources/test/CloudGovernance_WorkspaceReport_2026-11-30.csv` | Test (7rkd12) | 30 Nov 2026 | 770 | Workspace report, 103 columns (10 more than August). `EDRMS Site Type` filled 525 (520 EDRMS Project Site, 3 Single Retention Site, 2 Dual Retention Site). `Department` filled 624 but multi-valued (`ADBI;CSD`) and only 8 values. `Division` 0 filled. `ID` filled 770 (join key to the M365 site usage report). `Site URL` 0 filled; use `URL` |
| `sources/test/SharePointSiteUsageDetail_2026-11-28.csv` | Test | 28 Nov 2026 | 6,150 | Same 23 columns as August. `Site URL` still 0 filled; `Site Id` joins to the Workspace report `ID` on 522 of 525 EDRMS sites |
| `sources/test/SharePointActivityUserDetail_2026-11-28.csv` | Test | 28 Nov 2026 | 30 | Same 12 columns. 13 of 30 users have Viewed Or Edited File Count above 0. No site column |
| `sources/test/EntraUsers_2026-11-30.csv` | Test | 30 Nov 2026 | 293 | Entra 'Download users', only 11 columns in this download: id, displayName, userPrincipalName, userType (Member/Guest), identities, companyName (1 filled), creationType. **No department, no accountEnabled, no job title.** UPN matches all 30 users of the SharePoint activity report |
| `compliant_sites.csv` | Test | derived | 1,032 | The EDRMS sites filtered from the report above, with Department and storage. `SiteName` equals the Cloud Governance `Name` on 1,032 of 1,032. Derived, not raw |
| `evidence_SharePointSiteUsageDetail_2026-08-12.csv` | Test | 12 Aug 2026 | 2,575 | Microsoft 365 site usage: storage, files, page views, last activity per site. **`Site URL` is empty on every row** (the tenant conceals site details in usage reports), so no site name and no URL join |
| `evidence_SharePointActivityUserDetail_2026-08-12.csv` | Test | 12 Aug 2026 | 30 | Microsoft 365 per-user SharePoint activity |
| `evidence_CG_UsersExport_2026-08-14.csv` | Test | 14 Aug 2026 | 286 | Users. **Department 0 filled**; Job title, Office, Country filled |
| `evidence_CG_GroupsExport_2026-08-14.csv` | Test | 14 Aug 2026 | 676 | Microsoft 365 groups |
| `evidence_CG_UserActivityReport_2026-08-14.csv` | Test | 14 Aug 2026 | 7,482 | Cloud Governance audit activity per user |
| `evidence_CG_RequestReport_2026-08-14.csv` | Test | 14 Aug 2026 | 758 | Cloud Governance requests (site creation etc.) |
| `evidence_CG_AutoGeneratedTasks_2026-08-14.csv` | Test | 14 Aug 2026 | 224 | Cloud Governance tasks |
| `evidence_CG_GuestUserReport_2026-08-14.csv` | Test | 14 Aug 2026 | 9 | Guest users |
| `EDRMS_Merged_Site_CSV_Assessment.xlsx` | Production | n/a | n/a | **Our assessment only, not the data.** Measures the merged file below |

## Received, deliberately not in the repo (personal data)

| File | Tenant | Received | Rows | What it gives the report |
|---|---|---|---|---|
| `AP_All_Users_Staff_Consultants_Contractors.xlsx` | Production (ADB) | 5 Nov 2026, from the requester | 12,630 people (pivot, sheet `AP`, Grand Total 12,715) | Excel pivot of active accounts: Organization, Department, Division, Unit, Display Name, Email Id, Office Location. Values are only on the first row of each group (fill down), with 1,609 "Total" rows. **Not committed: it lists names and emails, and this repo serves a public site.** Counted 5 Nov: 12,577 unique ADB mailboxes after dropping 44 non-ADB or blank accounts and 9 repeats. Staff type from the email: 5,497 Staff, 4,477 `.consultant`, 2,603 `.contractor`. 53 Department codes, which include SD1, SD2, SD3, CCSD and CSD, not in the report's unit list. Office Location carries the RM and RO codes (INRM 217, SLRM 72, NARO 11). Proposed as the People tab of the single import template, giving headcount per unit and staff type |
| `EDRMS_Declared_Records_Merged_4.xlsx`, tab `VLOOKUP SITE` | Production (ADB) | 5 Nov 2026, from the requester | 947 rows, 938 distinct Site | Sir Rotsen's site list. Columns: Site, URL, Site Name, Department, Division, Production, Full Name (URL, Site Name and Full Name are formulas; cached values read). **No Category / Sub-category / Sub-group columns yet.** 129 rows use `/teams/`, 158 library links contain spaces, 9 rows are exact repeats, Site Name is the site title (e.g. "(Demo) SLRM"), not the URL name. 16 Departments, 34 Divisions. The import template's Sites tab now takes this tab as it is (web part 1.0.57). Not committed: the workbook also holds record level data |

## Missing: known to exist, not in the repo

| Source | Who has it | What it would give | Status |
|---|---|---|---|
| `EDRMS_Declared_Records_MergedVLOOKUP_SITE.csv` (the "merged file") | RAC / requester | Production tenant. 92 sites (38 production) with **Department (16) and Division (27)** and library paths. Per the assessment: 943 data rows, 6,203 empty padding rows | **Needed.** Save to `sources/production/` |
| Department / Office / RM / RO list (sir Rotsen) | RAC | The single grouping list confirmed in RAC Item 5 | Needed |
| HQ / RM / RO classification per list entry | RAC | Location type grouping (Item 5). No system holds it | Needed: Category / Sub-category / Sub-group columns in sir Rotsen's file. Until then derived (web part 1.0.57) |
| Approximate headcount per department | RAC | Item 1 | **Covered** by the AP All Users export (People tab, counted). Needs the code mapping below |
| Completed training list per department | RAC | Item 2 | Needed, manual. Per person (People tab) or a count per unit (Departments tab); RAC to say which |
| Go-Live date per department | RAC | Item 3 | Needed, manual |
| Site convention link per department | RAC | Item 4 | Needed |
| `public."Records"` export from `drm-npr` | ITD / AvePoint | Declared records (about 1,990 in UAT) | See `STATUS.md` section 1 |
| HR code mapping (SD1, SD2, SD3, CCSD, CSD and about 80 more) | RAC / BA team | Which report unit each AP Department or office code counts towards (Code mapping tab) | Needed |
| Folder count per library | AvePoint | Item 12 | Source not yet identified |
