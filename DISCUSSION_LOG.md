<!-- Mirror of "Discussion Log.md" in the Google Drive folder "R2026.4 Utilization Report"
     (id 1GOXO_dkq9tsUhlWTSCli1rewONrdpS6a). Same content; people shown by role here,
     full names only in Drive. Files live in Drive; update both together. -->

# EDRMS Utilization Report: discussion log

Last updated: 2 Dec 2026 (1.0.0.55). This file is the detailed record of the working chat. It is
replaced (not added to) each time it is updated, so it always shows the current state.

## 1. Where everything is

**Working folder (Google Drive):** "R2026.4 Utilization Report"
(folder id 1GOXO_dkq9tsUhlWTSCli1rewONrdpS6a). Every current file lives here under a
fixed name. When a file changes, the file in the folder is replaced, never duplicated.

| File in the folder | What it is | Drive id |
|---|---|---|
| Discussion Log.md | This file | (see folder) |
| SENDOFF - paste into new chat.md | Paste into a new chat to continue | (see folder) |
| Database Design - Util Reports.xlsx | The requester's database design, current version (2 Dec): sheets 10 SiteDivisionsList, 15 EDRMSLibraries and 16 EDRMSLibraryDocumentSummaries are HIDDEN (not in the design); 12 EDRMSSiteUsage holds FileCount, StorageUsedBytes and FileType per site (Microsoft Graph job, Microsoft 365); EDRMSSites.DivisionId written directly by the site list import; EDRMSSites has the full ACG columns (AcgStatus 0 = active, LastActiveAt…); new sheet "Import Process" (steps with report screens, the 3 client files, checks, system jobs, test findings); FileName added to 14 ReportImportBatches | 1-apLuS3uyNVfYJqEy4SH3cfptleX_sbx |
| Report Sources and Database deck.pptx | 28 slides (incl. 2 Import slides after Filters: how the Import button works, and how often each source loads + consistency rules), ADB template: title; how each table is filled (rebuilt 2 Dec: one card per table with source and key columns, straight 1 → n arrows, small legend, and a "Database design: [ paste link here ]" bar at the bottom for the requester's link); Morph stories: headline figures, filters and results, Sites tree (3 clear steps: import the site list → match URL and division code → draw the tree), EDRMS Sites (Active = Total 1,032, Inactive 0), ADB Users, Documents (12 EDRMSSiteUsage ← Microsoft Graph job, Microsoft 365 as sub-line), Records and Physical combined (5 figures: Records Declared, Documents, Declaration Rate, Physical Records, Share of Physical) | 1d_FhQGXnHWwrGFY01DkTtrLvsxUGfzDc |
| EDRMS Session Script.docx | Speaker script for the 45-minute session (about 39 min of talk + 6 min questions), one section per slide; the same text is in each slide's speaker notes | 1yMFKAwDzp6eghD4ce2QfUIG-23bNjXct |
| File Formats Source slide.pptx | 1 slide: File Formats Identified from FileType | 1qFjOmNGE-6ZplDt8mZYGanY-jgrz5kdp |
| UtilizationReport-src.zip | Developers' code, current version 1.0.0.56 | 1yjzgwwc114g1WzcEtpVumnAoyi4Qf7Ti |
| edrms-utilization-report.sppkg | Developers' built package, 1.0.0.56 | 1KmXr5cR5tquZQYLl6qRRHb3vaFtbhTAz |
| UtilizationReport-src 1.0.0.55 (old).zip / edrms-utilization-report 1.0.0.55 (old).sppkg | Previous pair, kept one version back | 1dVNPZyJuyRkk9OmI2z-rVmIvlg_dzE83 / 1sgqv6iq4b5earHABEjycgSwttPl3zy6w |
| EDRMS_Utilization_Report_SharePoint_2026-10-07.sppkg | Prototype web part (same code, old IDs), version 1.0.91 | 1SYT1Sh46Jmmmt3WFrOWxwPgKgw9_WS3- |
| EDRMS Declared Records Merged.xlsx | Client file: site list, tab "VLOOKUP SITE" (personal data) | 1DQvBSs3qazTOqZZr-2R3yuWqV7fAjUUY |
| All_Users_Staff_Consultants_Contractors.xlsx | Client file: HR All Users list (personal data) | 1wjSiVfYNuqSfYwNdYedrK6X6Qn02O-we |
| Number_of_Participant_and_Completion.xlsx | Client file: Cornerstone eTraining completion (personal data) | 1JUyT2RVAkQ7GDAZMRFpHHQYhVf7NC16s |
| Utilization_Report_Dropdown.xlsx | Client file: small 72-row sample, not the provision file | 1qjf7uDgMONjl4G1aS6UVcgyvRaGzNaK4 |

The four client files were added 2 Dec 2026 at the requester's request (the working folder is
private). Copies of the HR list and Dropdown also sit in "EDRMS report - source files".

**Client source files (personal data, private):** Drive folder "EDRMS report - source files"
(id 1W_U5oNIkt7WlCRKn7JYTJzWBhRUxsBzh), subfolder "Production - client manual files"
(id 1NrUkvxWodLebdPawk1rvxVx9VfBuZjKi). Never copy these into a public place.

**Other places:**
- Floot app (report demo): https://edrms-reporting-suite.floot.app (project d7e7628e-eaf3-4858-8a43-8341612737b4)
- Floot practice database browser: https://edrms-reporting-db-admin.floot.app (project a42346cb-40e4-47ef-af4c-c07156d0e7df).
  NOTE: its tables still follow the 30 Nov design (still has SiteDivisionList, SiteActivityUser,
  LibraryActivityUser, IsProduction; lacks SiteUserDailyActivity, FileType, ReportMonth,
  EDRMSUsers.DivisionId). Not yet synced to the current workbook.
- GitHub repo perezfiles01-droid/Jim (public): handoff docs REPORT_HANDOFF.txt,
  DEV_SOURCE_GUIDELINES.md, PORT_PLAN.md, CHANGES history; no client data there.
- SharePoint App Catalog (upload the .sppkg, choose Replace):
  https://7rkd12.sharepoint.com/sites/appcatalog/_layouts/15/tenantAppCatalog.aspx/manageApps

## 2. People

- Requester (me): BA on the ADB EDRMS Utilization Report.
- Lead developer: developer reviewing the database design and building the backend.
- Client contacts (two) who confirmed the Active Users definition.

## 3. Report versions delivered (developers' code)

Every report change goes into the developers' code, delivered as the pair
edrms-utilization-report.sppkg + UtilizationReport-src.zip, then rebuilt for Floot and the
prototype web part. Ask before making a change.

| Version | Date | Change |
|---|---|---|
| 1.0.0.47 | 30 Nov | Active Users wording "still employed" (later reversed) |
| 1.0.0.48 | 1 Dec | Breakdown result boxes follow Date Range (Previous month); sample data differs between months |
| 1.0.0.49 | 1 Dec | Active Users = used an EDRMS site in the selected period; Inactive = Headcount − Active |
| 1.0.0.50 | 1 Dec | Month shown once under "Filtered results" (cards no longer move); tooltip briefly "last 180 days" |
| 1.0.0.51 | 1 Dec | Active Users tooltip back to "…in the selected period" (no 180 days) |
| 1.0.0.52 | 1 Dec | Department Insights moved under "For future release", disabled |
| 1.0.0.53 | 1 Dec | Import moved to bottom of sidebar ("Import files", styled like Export); one upload per file; fixed hidden pop-up panels (Fluent layer host) |
| 1.0.0.54 | 1 Dec | Import panel = the client's 3 files with the client's own column names; searches every sheet and first 15 rows for the header |
| 1.0.0.55 | 2 Dec | Mockup A: Department + Count by in the Filtered results panel (results and chart); Report type, Display, Show #, View in a row in the chart card (chart only); "of X bank-wide" under each result box only when some departments are chosen; "N of M departments · Cumulative" line |
| 1.0.0.56 | 2 Dec | Mockup D1: Display (Month/Year) moves up to the Filtered results panel (results and chart); scope line adds the period (e.g. "Nov 2026"); long "of X bank-wide" lines end in "…" with the full text on hover |
| Prototype | | 1.0.83 → 1.0.89 alongside; 1.0.90 = 1.0.0.55; 1.0.91 = 1.0.0.56. Floot is on 1.0.0.55 (1.0.0.56 upload to Floot was blocked by a permission check; to redo) |

Next version: 1.0.0.57 (prototype 1.0.92).

## 4. Decisions made

**Definitions (confirmed with the client 1 Dec):**
- Number of ADB Users = Approximate ADB Headcount, from the BPMSD HR list.
- Active Users = people who opened, edited or uploaded a file on an EDRMS site in the selected
  period, from the Purview audit log stored in the database (history kept beyond 180 days;
  period follows the filter, no fixed 180 days).
- Inactive Users = Headcount − Active Users.
- Training completion comes from Cornerstone.
- "Last access" dates are shown per site only, never combined per department (client contact).
- HR "Is Active" = still employed (used for headcount), not the same as Active Users.
- ACG "Active" status = site is open (not archived/locked/deleted); not usage.

**Database design (requester's workbook, current):**
- Relationship: Department 1–n Division, Division 1–n Site (Divisions.DepartmentId,
  EDRMSSites.DivisionId).
- SiteDivisionsList REMOVED (agreed with the lead developer). The site list (VLOOKUP SITE) is imported only
  when the client's site list changes; each import matches sites by URL and writes
  EDRMSSites.DivisionId directly. Weekly ACG sync must not overwrite DivisionId. New sites
  get a division at the next upload.
- How the import sets DivisionId (explained 2 Dec): file row URL → matching EDRMSSites row
  (site already there from the ACG Workspace report); file Division code → Divisions table
  (kept; filled from the HR list and site list codes) → DivisionId → written on the site.
  Department follows through Divisions.DepartmentId. The Department > Division > Site tree in
  the breakdown is built with EDRMSSites → Divisions → Departments joins; sites with no
  DivisionId should show under "Unassigned".
- Reason for removing SiteDivisionsList: not recorded from the lead developer. Inferred: each site has one
  division, so one column on the site replaces the link table (fewer joins, no site with two
  or no divisions). Ask the lead developer if his own reason is wanted on record.
- URL matching strategy: normalise (lower case, no trailing slash), match by URL only;
  unmatched file rows listed and counted in ReportImportBatches.UnmatchedRows; ACG sites not in
  the file show as "Unassigned"; client fixes the file and re-imports.
- Departments filled by the imports: union of department codes in the VLOOKUP site list and
  the HR list (HR has more departments). DepartmentName has no source yet (files only have codes).
- Divisions in HR: 206 divisions, 197 under one department; 9 appear under two because of old
  codes (SG vs SD1/SD3/SD2, BPMS vs BPMSD, DOC vs DOCK), CCSD/SD2 move, and BRM (ITD person
  based in a resident mission). Treated as 1–n; map old codes on import.
- Added: 9 Divisions; 17 SiteUserDailyActivity (person × site × day from Purview);
  EDRMSUsers DepartmentId, DivisionId, IsActive, CompletedEdrmsTraining,
  TrainingCompletedDate, ReportMonth (one copy of the HR list per month, for Previous month
  headcount); EDRMSLibraryDocumentSummaries.FileType (row = library × month × file type);
  EDRMSLibraries kept (links library → site).
- Removed: SiteActivityUser, LibraryActivityUser; unused columns in EDRMSSites,
  EDRMSSiteUsage, Departments, EDRMSUsers (EntraUserObjectId, UserType); DepartmentManualFigures.
- File Formats Identified = distinct FileType with files for the selected sites and month
  (Microsoft Graph job, not built or tested yet).
- Current sheet numbers: 8 Departments, 9 Divisions, 10 EDRMSSites, 11 EDRMSUsers,
  12 EDRMSSiteUsage, 13 ReportImportDataSyncRun, 14 ReportImportBatches, 15 EDRMSLibraries,
  16 EDRMSLibraryDocumentSummaries, 17 SiteUserDailyActivity; 4 Records (existing).

**Figures and their tables (Bank-wide Oversight):**
| Figure | Table(s) |
|---|---|
| EDRMS Sites, Active/Inactive Sites | 10 EDRMSSites + 12 EDRMSSiteUsage.LastActivityDate in month |
| Documents, Storage | 12 EDRMSSiteUsage (FileCount, StorageUsedBytes) |
| File Formats Identified | 16 EDRMSLibraryDocumentSummaries.FileType via 15 EDRMSLibraries |
| Records Declared, Declaration Rate | 4 Records (+ Documents) |
| Physical, Share of Physical | 4 Records EDRMSMeta HasPhysical |
| Headcount, Training, Completion Rate | 11 EDRMSUsers (by ReportMonth, Department, Division) |
| Active/Inactive Users | 17 SiteUserDailyActivity (Purview) |
| Data as of | 13 ReportImportDataSyncRun |

**Purview operations for Active Users (recommended):** FileAccessed, FileModified,
FileUploaded (core); optionally FileAccessedExtended, FileModifiedExtended, FileDownloaded,
FilePreviewed, FileCheckedIn/Out, FileRenamed/Moved/Copied. Exclude PageViewed (optional),
FileDeleted, SearchQueryPerformed, ListViewed, system accounts. Not yet checked against ADB logs.

**Weekly vs monthly sources:** each source loads on its own schedule and is logged in
ReportImportBatches; the report refreshes weekly with the latest each source has; ratios
should use both figures from the same month-end.

## 5. Manual imports (report Import panel, 1.0.0.54)

| Section | Client file | Columns checked |
|---|---|---|
| Site list | EDRMS Declared Records Merged.xlsx, tab "VLOOKUP SITE" (955 sites, 946 unique URLs, Production Yes 813 / No 142) | URL, Department, Division, Production |
| HR All Users list | All_Users_Staff_Consultants_Contractors.xlsx (header row 3 on sheet "Detail1"; also tab "Employees All User") | Email Id, Is Active, Department, Division |
| eTraining completion | Number_of_Participant_and_Completion.xlsx (Cornerstone; header row 9 on sheet "(2)") | User - User Email, Training - Training Title, Transcript - Transcript Status, Transcript - Transcript Completed Date |

The panel only checks files today; saving into tables is backend work for the developers.
The Utilization_Report_Dropdown.xlsx (72 rows) is a small sample, not the provision file.
AP_All_Users… files are pivot versions of the HR list.

## 5b. Permissions for the system jobs (from the developers' API list)

| Permission | For | Status |
|---|---|---|
| ACG (Cloud Governance) job permission / whitelisting | 10 EDRMSSites (Workspace report) | Needed ("backbone" of the report); ticket filed by the client's EDRMS lead, issue on which container to whitelist |
| Reports.Read.All (Application) | 12 EDRMSSiteUsage (M365 usage report) | Needed |
| AuditLogsQuery.Read.All (Application) | 17 SiteUserDailyActivity (Purview) | Needed |
| Graph permission for libraries/files | 15, 16 (FileType) | To confirm (not in the developers' list yet) |
| User.Read.All (Application) | Entra users | No longer needed: HR file replaces Entra |

## 6. Open items

1. Confirm HR Email Id = Microsoft 365 sign-in (UPN); Active Users matching depends on it.
2. Test/UAT site exclusion: VLOOKUP has Production Yes/No, but IsProduction is not in the
   current design; decide how the developers exclude test sites.
3. Purview weekly import feasibility (the lead developer); retention in ADB tenant (180 days or 1 year).
4. Microsoft Graph job for FileType: not built or tested.
5. Developers' Web API needs queries for every figure; today it returns only Active Sites,
   Documents, Records Declared and sites per department; the rest is sample data.
6. the lead developer's question whether the imports are a new CR: confirm with the lead/client.
7. DepartmentName: full names DO exist for 96 departments (Merged file, VLOOKUP OTHERS tab, columns Dept / Department Name). Only 9 HR codes have none (ADBI, BDIR, BPMS, DOC, ITID, OPPP, SDCC, SG, TRANS): ask the client where they belong.
8. Practice database in Floot not yet updated to the current design.
9. Workbook tidy items on EDRMSUsers: A2 description still says "one row per person";
   ReportMonth row missing Release Effective and Remarks; Departments descriptions still say
   "Department list" import.
10. Import rule for a Division code in the site list that is not in Divisions (old codes):
    map or flag the row.
12. EDRMSSites.DepartmentId (column 3) still in the workbook: recommended to remove (site → division → department only). Workbook descriptions still say "Department list" / "Division list" imports: should say VLOOKUP OTHERS + HR list / HR list + VLOOKUP SITE.
13. Proposed import rules (not yet confirmed with the lead developer): (a) division code not in Divisions → create it under the row's department and log it in ReportImportBatches; flag the row only if the department is unknown too; (b) division = department code (382 of 955 sites) or blank → the department's "HQ" division. Checked 2 Dec: 11 of 34 VLOOKUP division codes (367 sites) are not HR divisions.
14. Deck: Morph stories done for every card (2 Dec). The relationship diagram was removed from the deck; slide 2 (how each table is filled) may still show EDRMSSites.DepartmentId.
15. Active Sites definition, asked to the client 2 Dec: (a) Cloud Governance Workspace report Site Status = Active (site open; what is used now) or (b) used in the month, from ACG "Last Active Time" or M365 "Last Activity Date" (design notes planned M365). Also Inactive = not active, and whether Production = No sites are excluded. Waiting for the answer.
16. Sources update (2 Dec): Active Sites comes from Cloud Governance (said by the client side). Proposed: one Graph job fills Documents, Storage (library quota used, includes versions) and File Formats per site, so the M365 usage report and Reports.Read.All are no longer needed. FileType stays in its own table (site × month × file type; could replace library level, check nothing needs libraries). Weekly vs monthly sources: proposed "month close" (weekly loads replace the current month; last load of the month frozen as month-end; previous months use month-end figures; each card (i) shows its own source date). To confirm with the lead developer.
17. Import file traceability (2 Dec, with the lead developer): The lead developer said saving the uploaded file to SharePoint needs an extra feature (user imports → backend reads → backend uploads to SharePoint). Proposed simpler scope: add only FileName to 14 ReportImportBatches (with CreatedBy, StartedAt, ReportPeriod, row counts, Status that already exist); the admin keeps the original file in an agreed SharePoint folder; automatic saving to SharePoint (FileUrl) flagged as a later-release consideration, not current scope. Also proposed: each load tagged with its month, re-upload for the same month replaces it, each card (i) shows its own source date.
18. Active Sites answered by a client contact (2 Dec): RAC will add a tag for the site status later; for now all sites are active (no site disposal yet). So Active Sites = Total Sites, Inactive = 0. The report's sample data still shows 466 / 566: change it if wanted (report change, ask first).
19. Import panel test with the real client files (2 Dec): (a) the Merged file is 12 MB, over the 10 MB limit; (b) the HR file was read from sheet "Detail1" (41 rows) instead of "Employees All User" (~11,980); (c) the Cornerstone file has 36,304 rows of all courses, so filter on the EDRMS course title; (d) no month asked on upload. Listed in the workbook's Import Process sheet, section E.
20. Documents count (2 Dec, with the lead developer): M365 usage report "Active File Count" > 0 on a site with no documents (counts files with activity, incl. Site Pages e.g. Home.aspx and system libraries); Graph count = 0 and SPO shows no documents, so Graph matches SPO. The lead developer: confirm with the client which to use: A) M365 report or B) documents in the document libraries as seen in SPO (via Graph, excluding Site Pages/Site Assets/Style Library/Preservation Hold). Recommended B; Storage follows the same choice. If B, the library table (15 EDRMSLibraries, IsIncludedInReport) may come back. Waiting for the client. UPDATE 2 Dec: a client contact says the client currently uses a report from an AvePoint colleague with the count per library per site (source unknown: Graph or M365); some document libraries and all SharePoint lists are excluded. So: count per document library (Graph) with an include/exclude flag (15 EDRMSLibraries.IsIncludedInReport). Asked the client contact for a sample of an AvePoint colleague's report, how it is generated, and the exclusion list. UPDATE 2 Dec (later): the client's reference file is "EDRMS_Sites_File_Summary" (saved in this folder, id 1bwZEavKnSMZLCJ6F_uGntZA5bRi4sNUr). an AvePoint colleague: it comes from AvePoint Cloud Management Report Center; not sure there is an open API; offered to ask product dev the product developer. File check: 50 sites only; No. Documents = sum of the site's libraries (list attachments counted separately as list items); Site Assets (1,897) and Site Pages (427) ARE included; file types per site; total 1,897,735 documents. Next: the product developer to confirm an API; if none, Graph per library with the same rules (decide on Site Assets / Site Pages).
11. Tell The lead developer: ACG sync updates only its own columns and never DivisionId (message drafted 2 Dec).

## 7. Last conversation points

1 Dec, with the lead developer:
- Agreed: remove SiteDivisionsList; keep the site list import; DivisionId set at import.
- Sent the lead developer the database design changes summary and points to review.
- the lead developer could not open ADB SharePoint links; files to be sent directly in Teams
  (HR and Cornerstone files contain names and emails).
- Explained Department 1–n Division 1–n Site to the lead developer.

2 Dec (requester only):
- Walked through how DivisionId is set without SiteDivisionsList, why ACG must not overwrite
  it, and how the Department > Division > Site tree is still built.
- Saved the four client files into the working folder.
- Renamed the working folder to "R2026.4 Utilization Report". Set up GitHub to mirror it:
  DISCUSSION_LOG.md (people by role), "START HERE" standing workflow in CLAUDE.md, Drive
  pointers in REPORT_HANDOFF.txt and sources/README.md. From now on both logs are updated together.
- Explained Month vs Year under Cumulative with 1 period (same end date, so same figures: normal).
- Delivered 1.0.0.55 (Mockup A filter layout), prototype web part 1.0.90 and Floot (same build), checked in a test copy (build 0 errors / 316 warnings; browser checks pass, no page scroll at 1600x900, 1840x1050, 2560x1440).
- Delivered 1.0.0.56 (Display moved up, mockup D1) and prototype 1.0.91; Floot still on 1.0.0.55.
- Deck updated to the 1.0.0.56 screens; headline callout slide replaced by a Morph story; saved to Drive.
- Deck: all callout-style slides removed; filters slide replaced by a Morph story (34 slides).
- Deck rebuilt on the ADB template with a simpler row layout (figure ← table ← source).
- Deck: card stories open straight on the highlighted card (no repeated clean-screen slide); 32 slides.
- Deck: relationship and sources slides removed, "how each table is filled" moved to slide 2, headline back-slide removed (29 slides).
- Drafted the client question on the meaning of Active Sites (item 15).
- Discussed: FileType not in EDRMSSiteUsage (would multiply rows); Graph can replace the M365 usage report; Active Sites from Cloud Governance; month close for weekly vs monthly sources.
- Workbook: added the Import Process sheet (with report screens) and FileName on 14. Deck updated to the new database (Graph for documents, clearer Sites tree, Active Sites = Total).
- Corrected deck and Import Process sheet for the hidden sheets (no SiteDivisionsList, no Libraries tables).
- Deck: Records and Physical stories combined into one (all 5 figures kept); 27 slides.
- Deck: slide 2 rebuilt (clean cards and arrows, link bar for the database design); last Records slide removed; 26 slides.
- Deck: 2 Import slides added (how it works with the report screens; frequency, what each source feeds, rules); 28 slides.
- Session script written (Word file + speaker notes in the deck, which is now the requester's edited copy).
- Deck slide 2: permissions panel restored (ACG job, Graph Sites.Read.All, Purview AuditLogsQuery.Read.All; not needed: User.Read.All, Reports.Read.All); arrow labels no longer cover text; script updated.
- Deck slide 2: bottom row now has "Manual files: Site list (VLOOKUP SITE) · HR All Users list · eTraining completion" (labels ready to hyperlink) beside "Database design: [ paste link here ]".
- Documents test (item 20), 2 Dec 2026, test tenant site projectsite01 ("Centralized Declaration"): Graph search query (POST /v1.0/search/query, driveItem, path:"https://7rkd12.sharepoint.com/sites/projectsite01" IsDocument:true, FileType aggregation) returned 108 documents, 10 file types (docx 43, pdf 29, xlsx 15, csv 7, eml 6, txt 3, xls 2, tar 1, zip 1, pptx 1). Run as the test user (delegated, so only what that user can open). Next: run the Cloud Management Configuration Report on the same site and compare (No. Documents and No. File Types). Site has 11 visible libraries plus the list "flowtest" (list attachments not in the Graph figure); no Site Pages or Site Assets.

### How to get No. Documents and No. File Types for a site in Microsoft Graph (used for the projectsite01 test, 2 Dec 2026)

1. Open Graph Explorer: https://developer.microsoft.com/en-us/graph/graph-explorer?tenant=7rkd12.onmicrosoft.com and sign in as the test user.
2. Optional, check the site opens: GET https://graph.microsoft.com/v1.0/sites/7rkd12.sharepoint.com:/sites/projectsite01
3. Set the method dropdown (top left) to **POST** (not GET, or you get 415 Unsupported Media Type).
4. Address bar: https://graph.microsoft.com/v1.0/search/query
5. Request Headers tab: key `Content-Type`, value `application/json`, then Add.
6. Request Body tab, paste:

```json
{
  "requests": [
    {
      "entityTypes": ["driveItem"],
      "query": { "queryString": "path:\"https://7rkd12.sharepoint.com/sites/projectsite01\" IsDocument:true" },
      "size": 1,
      "aggregations": [
        { "field": "FileType", "size": 100, "bucketDefinition": { "sortBy": "count", "isDescending": true, "minimumCount": 0 } }
      ]
    }
  ]
}
```

7. Click Run query. If asked, Modify Permissions: consent Files.Read.All and Sites.Read.All.
8. Read the result: `"total"` = No. Documents; number of entries under `"buckets"` = No. File Types (each bucket's `count` = files of that type).
9. For another site, change only the address inside `path:"..."`.

Notes: delegated access, so only files the signed-in user can open are counted; search index can lag a few minutes; list attachments are not included. Optional per-library check: GET https://graph.microsoft.com/v1.0/sites/{site-id}/lists?$select=id,displayName,list, then GET .../lists/{list-id}/items?$expand=fields($select=FileLeafRef,FSObjType)&$select=id&$top=999 (FSObjType 0 = file).

Result for projectsite01: 108 documents, 10 file types (docx 43, pdf 29, xlsx 15, csv 7, eml 6, txt 3, xls 2, tar 1, zip 1, pptx 1). Cloud Management figure: pending.

### Documents test, site 2: HR_HongKong (2 Dec 2026)

- Graph search (same POST query, path:"https://7rkd12.sharepoint.com/sites/HR_HongKong") returned total 0, although the libraries hold files. Search can miss sites/libraries (excluded from search or not indexed), so Search is not a safe source for document counts.
- Graph lists call (GET https://graph.microsoft.com/v1.0/sites/7rkd12.sharepoint.com:/sites/HR_HongKong:/lists?$select=id,displayName,list) hides some system libraries (Form Templates, Site Pages, Style Library).
- Graph items per library: GET https://graph.microsoft.com/v1.0/sites/7rkd12.sharepoint.com:/sites/HR_HongKong:/lists/{list-id}/items?$expand=fields($select=FileLeafRef,FSObjType)&$select=id&$top=999 (FSObjType 0 = file). Auditing = 3 files (docx 1, eml 2).
- Whole site in one call, in the browser (SharePoint REST, counts include folders, no file types):
  https://7rkd12.sharepoint.com/sites/HR_HongKong/_api/web/lists?$select=Title,ItemCount&$filter=Hidden eq false and BaseType eq 1

| Library | Items |
|---|---|
| Auditing | 3 |
| Budgeting Preparation, Implementation and Monitoring | 0 |
| Documents | 27 |
| Form Templates | 0 |
| Site Collection Documents | 4 |
| Site Collection Images | 0 |
| Site Pages | 0 |
| Style Library (system files) | 163 |
| Total | 197 (user libraries only: 34) |

Comparison with Cloud Management "No. Documents" (pending):

| Site | All libraries | User libraries only | Cloud Management |
|---|---|---|---|
| projectsite01 | not checked | 108 (Graph search, 10 file types) | pending |
| HR_HongKong | 197 | 34 | pending |

Key question: does Cloud Management count system libraries (Style Library, Site Assets, Site Pages)? The client reference file did (Site Assets, Site Pages).

### Cloud Management result for HR_HongKong (Configuration Report, 2 Dec 2026)

Site Summary: No. Libraries 8, **No. Documents 85**, No. List Attachments 0, **No. File Types 8**.

| Library | SharePoint ItemCount (incl. folders) | Cloud Management File/Attachment Count |
|---|---|---|
| Auditing | 3 | 3 |
| Budgeting Preparation, Implementation and Monitoring | 0 | 0 |
| Documents | 27 | 18 |
| Form Templates | 0 | 0 |
| Site Collection Documents | 4 | 3 |
| Site Collection Images | 0 | 0 |
| Site Pages | 0 | 0 |
| Style Library | 163 | 61 |
| Total | 197 | 85 |

Finding: Cloud Management "No. Documents" = files only (no folders) in every non-hidden library, including system libraries (Style Library 61), plus list attachments. The 197 vs 85 gap is folders. To match in Graph: count FSObjType 0 in every non-hidden library, system ones included (the Graph lists call hides Style Library, Site Pages and Form Templates, so they must be read by id/title), and add list attachments. Graph search is not suitable (returned 0 for this site).
- Decision (requester, 2 Dec 2026): Documents, Storage and File Formats come from the Cloud Management Configuration Report (Site Summary: No. Documents, Size (MB), No. File Types), not Microsoft Graph or the Microsoft 365 usage report. Deck and session script updated (slides 2, 5, 8, 11, 25, 28 and notes; Graph permission replaced by the Cloud Management app profile; Reports.Read.All not needed).
- Deck: three clarification slides added after slide 2 (3 permissions, 4 how each source connects, 5 confirm documents, storage and file formats from Cloud Management); speaker notes removed from the deck (script kept in the Word file, renumbered to 31 slides).
- New deck "EDRMS Database, Documents and Imports deck.pptx" (13 slides, Drive): (1) tables in the design with status, relationship map with Pending/To update/To confirm tags, permissions, connections; (2) documents: options and permissions, decision to use the Cloud Management file the client already has, still checking for an open API, figures to confirm; (3) Import files, import/export points to agree, frequency, accuracy rules for different frequencies; what we need from the client.
- New deck reworked to 10 visual slides: agenda; table map (no status tags, permissions panel kept); Documents (whole UI, documents page, two ways to count: Graph vs Cloud Management with HR_HongKong figures, Cloud Management counting rule, PENDING CSOM API connection); Import (whole UI pointing to Import files, the panel, monthly timeline of how often each source loads, accuracy rules with the Inactive Users example). Export, points to agree and next steps removed.
- New deck slide 3 simplified: one card per table (what it gives, key columns, source colour), Departments → Divisions → Sites → Usage/Activity/Records, Users → Activity, refresh log, permissions panel, manual files and database design bars.
- Script written for the 10-slide deck: "EDRMS Database, Documents and Imports script.docx" (Drive), about 22 minutes plus questions.
- New deck: 8 table slides added after the table map (Departments, Divisions, EDRMS Users, EDRMS Sites, Site Usage, Site User Daily Activity, Records, Refresh log): same map with the table highlighted, connected tables kept, others faded, and four tiles (one row, example, connects, gives the report). 18 slides.
- Correction (requester, 3 Dec 2026): Records from the EDRMS app load weekly like the other system jobs, not live. New deck (frequency slide, Records card) and script updated. The older "Report Sources and Database deck" still says Live for Records.
- Backend discussion with the client, 3 Dec 2026: table 12 (documents, storage, file formats) runs monthly because the client statistics are monthly; table 10 can run daily with a month-end freeze so both use the same month-end date; refresh works as one monthly "bus" run through each source in order (13 = run, 14 = each stop); if a stop fails, the job goes back and retries until all stops succeed (suggest a retry limit and alert). Pending: the PowerShell syndication script that runs across all EDRMS sites, to help determine job frequency. Also: test each source to decide daily, weekly or monthly. Database diagram: waiting on the lead developer.
- Report 1.0.0.57 delivered (3 Dec 2026): home icon before the Bank-wide Oversight title replaces the Back to overview button (Mockup A). Developers pair and prototype web part 1.0.92 in Drive; 1.0.0.56 kept as the (old) pair. Floot not updated (upload was refused before). Also today: walkthrough deck (overview and each card), V3.0 vs current comparison, Import cases slide (7 questions), panel slides from the real screenshot.
- Documents source decision (3 Dec 2026): Cloud Management has no public API. The product developer advised against a tenant-wide report (one long DAO job, columns not customisable) and suggested copying the counting code; since only about 50 EDRMS sites exist for now (same size as the current weekly report), the route is: schedule the Cloud Management Configuration Report for the EDRMS sites, export it to a SharePoint library (proven in the test tenant, "Cloud Management Reports" library on app_edrms_data), and the lead developer builds the job that reads the latest file into table 12 (matched to table 10 by site URL; logged in table 14). The lead developer will handle it. Open: whether the GAO disconnect from DAO affects scheduled reports (asked); storage figure to use (suggest site collection size, confirm with the client). Copying the counting code remains the long-term option as sites grow.
- 3 to 4 Dec 2026: lead developer ran the PowerShell frequency test on the test tenant (630 sites: 549 read, 81 errors; recommended Monthly 521, Weekly 14, Daily 4; full run about 61 minutes, about 6 s per site; its document counts use search and do not match Cloud Management; ADB change frequency still unknown). New deck "EDRMS Job Scenarios deck.pptx" (Drive, 10 slides): month of jobs, month close, what the report shows mid-month, failures and retries, late or missing data, corrections, site and people changes, calendar and access, and 9 decisions for the client.
- Backend discussion recording (3 Dec 2026, 67 min) transcribed in-session (open-source model; transcript in Drive). Decisions: table 10 sites daily (about a day of delay is fine; new sites only count once handed over); table 17 active users also daily ("similar to 10"); table 12 documents weekly while a new department is onboarding (weekly check-ins), monthly after; the "as of" date only moves when the whole run completes: steps run in order, a failed step is retried before moving on, and users keep seeing the previous completed run (same as their SharePoint backup logic); stagger heavy jobs on different days; documents, storage and file formats from Cloud Management (confirmed), coordinate with the client EDRMS lead on exclusions (Site Pages, hidden libraries, list items counted as documents; libraries validated against the retention library list; sites with whole-site retention); flag UAT sites in table 10; client to send the final department and division list (with IDs) this week; add slides showing each card selected (done: walkthrough deck); replace Back to overview with a clickable home icon beside the Bank-wide Oversight title (done: 1.0.0.57). Pending: refresh time per table (PowerShell test, done on test tenant), continue the remaining items at the next meeting.
- 4 Dec 2026: the client rejected the Cloud Management -> SharePoint library -> database workaround. They want Microsoft Graph API, cloning Cloud Management counting logic so document count, storage and file types match. Options sent to the lead developer: (1) a private Cloud Management API, if any; (2) clone the logic with Graph (files only, all non-hidden libraries incl. system ones, plus list attachments; site storage; file extensions), reading libraries directly, not search; test against HR_HongKong (85 documents, 7.87 MB, 8 file types). Also discussed: per-card "as of" dates (backend team prefers not; lighter version via table 14 proposed), the ADB Users mixed-source rules (inactive and training rate at month end), the declaration rate on the same date for records and documents, and an updates slide (Drive).
- 1.0.0.58 (7 Dec 2026): header "Last updated <date>" (date only) instead of "Data as of"; a date line under each card (Sites, Documents, Records, Physical daily; ADB Users monthly); ADB Users breakdown boxes show their own dates (headcount and training monthly, active users daily, inactive at month end); left nav "Bank-wide Oversight" resets to the default view. Sample dates until the backend exposes load dates. Prototype web part 1.0.93. Floot not updated.
- 1.0.0.59 (7 Dec 2026): card date beside the figure (option A); (i) on "Last updated" explaining it; ADB Users boxes aligned (figure and (i) centred, date under the label) and inactive users daily (updates with active users); (i) texts say active, inactive, completed training and completion rate count only people in the approximate headcount (HR list); chart scrollbar starts after the fixed axis; left nav click on the default view no longer redraws. Prototype web part 1.0.94. Floot not updated.
- 1.0.0.60 (7 Dec 2026): per-card dates removed (cards and ADB Users boxes). The client only asked for one "as of" date that moves after a fully successful run (meeting 3 Dec); the backend team preferred no card dates. The report keeps one "Last updated" date with its (i), and each card and box (i) now says how often the figure refreshes (daily or monthly). Prototype web part 1.0.95. Floot not updated. Floot test backend paused: the report already calls the developers' own API, and the requester asked not to change that prebuilt setup.
- 1.0.0.61 (7 Dec 2026): header label "Last updated" becomes "Data up to <date>", the cut-off date the figures cover (a refresh finishing 1 Dec shows 30 Nov, like the client's "6 a.m. update as of midnight" example). Its (i) says the date only moves after every scheduled update succeeds (otherwise the last complete data stays), which cards refresh daily, and that headcount and training follow the latest monthly HR and Cornerstone upload. Exports use the same wording. Prototype web part 1.0.96. Floot not updated. HR and Cornerstone uploads stay monthly: they are the base for active, inactive and training figures.
- 1.0.0.62 (7 Dec 2026): ADB Users breakdown boxes Approximate ADB Headcount, Completed EDRMS training and Training Completion Rate show "as of <month>" under the label (month of the HR list and Cornerstone upload; follows Current/Previous month), because these monthly uploads can lag the daily "Data up to" date. Active and Inactive Users have no date. Backend: return the data month of the latest HR and Cornerstone loads (table 14). Prototype web part 1.0.97. Floot not updated.
- 1.0.0.63 (7 Dec 2026): left menu Bank-wide Oversight now works like the home icon: returns to the overview and keeps every filter (overview and each card's Date Range and Department); on the overview nothing moves. "Data up to" (i) shortened: figures cover data up to the end of that day; the report refreshes daily and the date only moves once every update succeeds; headcount and training show the month of the latest HR and Cornerstone upload. Also agreed today: job design sent to the lead developers (one job per card in sequence with retries and alert, final publish job; monthly HR and Cornerstone uploads checked and saved on upload and shown at the next nightly publish); training counted against the HR list month, matched by email, once per person. Prototype web part 1.0.98. Floot not updated.
- 1.0.0.64 (9 Dec 2026): refreshing the page now opens the default view (overview, all filters at default) and clears the saved view from the address; the address still updates with every filter change, so a copied link opens the same view; home icon and left menu still keep filters. No visual change (requester chose this over a "Filters applied" line for now; mockup of that line with × per filter and Reset to default kept for later). Also 9 Dec: lead developer confirmed the daily job sequence is possible; Cloud Management to Graph research is with a backend developer (busy with the current release), then the lead developer implements; DB structure changed, lead developer updating affected parts; frontend developer asked to align the UI with 1.0.0.63; client-side developer asked for effort estimates of the SharePoint library route vs the Graph clone. Prototype web part 1.0.99. Floot not updated.
- 10 Dec 2026: lead developers propose the Documents job (Documents, Storage, File Formats) run weekly on Friday nights (full scan of every EDRMS site is slow and competes with the backend API); message to the client with Option A (Documents weekly with its own "as of", others daily, recommended) and Option B (all weekly) drafted. Purview: first run backfills 180 days, then daily activity is stored in table 17 so history goes beyond 180 days. New deck "Utilization Report Views and Database Columns.pptx" (Drive): one animated slide per view mapping each card, box and filter to its table, column and join path from "Database Design Util Reports".
- 1.0.0.65 (11 Dec 2026): the house icon beside the Bank-wide Oversight title is always shown; from a breakdown it returns to the overview keeping all filters; on the overview it does nothing. Prototype web part 1.0.100. Also 10-11 Dec: client contact agreed Documents weekly (Friday night) plus a month-end scan (backend developer: feasible); EDRMS Sites daily (lead developer: ACG sync about 1 minute, no trigger needed); Records and Physical requested real time (pending dev); Purview for Active Users too heavy (Purview test via a client contact: ~200,000 entries for one site in a week); interim proposal: Microsoft 365 SharePoint user activity report (all SharePoint sites, cannot be filtered to EDRMS sites), Purview later after resource upgrade; Active Sites = Total Sites for now (client contact, 2 Dec). PBL: "Utilization Report Backlog - Reviewed.xlsx" (Drive) with Tooltips sheet and Change Log; "Utilization Report Views Data Mapping.pptx" (Drive).
- 11-14 Dec 2026: "Utilization Report Dev Changes.xlsx" made for the developers' version (items with Current / Change to and screenshots): home icon, left menu, graph order, legend and axis label, department dropdown spacing, Department > Division > Site drill-down (ADB Users: Department > Division), Import files panel, column sorting (3rd click returns to default), graph hover box (department and month), fixed Count and Department axis labels, Records and Physical real time.
- 1.0.0.66 (14 Dec 2026): Import files panel works like the Board Meeting "Upload a Document" panel: file type dropdown, Upload button (one file, .xlsx or .csv, under 10 MB), chosen file with row count, note that a new file replaces the current one with last imported date and person, Cancel and Upload at the bottom, success message after upload. Prototype web part 1.0.101.
- 1.0.0.67 (14 Dec 2026): Records and Physical breakdowns (Current month) show a line under each box title like ADB Users: Records Declared, Physical Records and Share of Physical Records "Live"; Documents and Declaration Rate "as of <last weekly documents scan>". Declaration Rate = records ÷ documents both counted at the weekly scan (records snapshot saved at the scan, or counted back by CreatedDate; to confirm with the developers). Previous month: no line, (i) says figure at month end. Card (i): Documents weekly, Records and Physical real time. Prototype web part 1.0.102.
- Database design: row 2 descriptions proposed to say each table's source (ACG daily, Graph documents job weekly cloning Cloud Management, HR and Cornerstone monthly uploads, Purview); EDRMSSiteUsage now filled by the Graph job, not the M365 usage report. Reviewer asked for ADB department and division IDs: proposed AdbDepartmentId and AdbDivisionId (text) in Departments and Divisions; waiting for the client's list with IDs. AcgStatus vs RAC status tag explained (client's EDRMS lead, 2 Dec: all sites active for now; RAC to tag sites no longer in use).
- 1.0.0.68 (14 Dec 2026): PDF and PowerPoint export run behind a white loading screen (spinner, "Preparing your PowerPoint…", "Slide 3 of 6", "Saving the file…"); the views the export opens are no longer seen and clicks, keys and scrolling are blocked until the file downloads; the screen never appears in the slides. Also 14 Dec: dev change list items added (sidebar, as-of lines, scrollbar, dropdown drill-down keeping the developers' banded look, dropdown position at 100% zoom, page link and refresh, PDF/PPT export not working in the developers' version). Graph export to Excel: frontend only and small; suggested as nice-to-have in the PBL (row 16) unless the client asks. Prototype web part 1.0.103.
- 1.0.0.69 (14 Dec 2026): the white export screen (1.0.0.68) is replaced by a small progress box at the bottom right ("Preparing your PowerPoint…", slide count, progress bar, then "✓ PowerPoint downloaded"); the report stays usable during the export because the PowerPoint is drawn from a copy off screen with the filters as they were when Export was clicked; the page link and the reader's view are never changed. Department labels on the graph: dev change row added (prototype 12px semibold). Prototype web part 1.0.104.
- 1.0.0.70 (14 Dec 2026): PowerPoint export shows each card's Current month and Previous month side by side on its slide (captions "Current month · Nov 2026" / "Previous month · Oct 2026"), whatever Date Range is chosen on screen; Overview slide unchanged. Prototype web part 1.0.105.
- 1.0.0.71 (14 Dec 2026): export progress box removed; while a PDF or PowerPoint is made, the Export button shows a spinning circle instead of its download icon (text stays "Export") and can't be clicked again; nothing else appears when done. Report stays usable. Also: CreatedDate explained (row insert time, UTC, set by the system); question for the developers whether Records.CreatedDate is the declaration date. Prototype web part 1.0.106.
- 1.0.0.72 (15 Dec 2026): sidebar icons match the developers' version: Department Insights Board, Project Insights Diamond, Institutional File Plan bulleted list (others unchanged). Prototype web part 1.0.107.
- 1.0.0.73 (15 Dec 2026): Documents breakdown (Current month): Documents, Storage (GB) and File Formats Identified boxes show "as of <last weekly documents scan>"; none for Previous month; the Documents card stays like the other cards (no date; (i) says weekly). Developers to expose the last successful documents scan date (from the import log, table 14). Prototype web part 1.0.108.
- 1.0.0.74 (15 Dec 2026): no copying anywhere in the report: no text can be selected (titles, cards, filters, chart labels and legends, tables, menus, tooltips, pop-ups) and Copy/Cut copy nothing; search boxes still work; exports (Export table, PDF, PowerPoint) kept as the way to take figures out. New file hooks/useNoCopy.ts. Prototype web part 1.0.109.
- 1.0.0.75 (15 Dec 2026): PDF export fixed (was splitting the chart over 3 pages on a tall screen): header and cards as on screen without buttons, the open view drawn off screen at a fixed size; the chart view always fits one A4 page on any screen (tested 1366x768 to 2560x1440 and 1920x2000); tables continue only between rows. Also: File Formats Identified = number of distinct file types per site (e.g. Site A: 5); the database design column FileType (one extension per row, e.g. docx) to be aligned with the lead developer. Prototype web part 1.0.110.
- 15 Dec 2026: "Job Frequency.xlsx" (Drive): scheduled jobs in run order (1 Sites sync daily; 2 User activity daily; 3 Documents scan Friday; 3.1 Records snapshot inside the scan, for the Declaration Rate only; 4 Month-end scan; 5 Publish run daily), manual uploads, how they connect, and an example week. Records and Physical are live (no job). Also: DepartmentID = ADB's own department ID (not our uuid); client will provide full name, email, employee type, department/division/unit/organization (code, long and short name), location and status; Sites by month to use WorkspaceCreatedAt (handover date to check); developers still need the source zip for UI changes.
- 15 Dec 2026: current PBL saved to Drive as "EDRMS Product Backlog - V2.10.xlsx" (includes the Data Update Schedule sheet). Compared with prototype 1.0.0.75: mostly matches; gaps listed in chat (card millions format, home icon wording, refresh/invalid link, Active Sites sample, as-of / Live lines, Declaration Rate at scan date, PDF/PPT behaviour and file names, import panel and HR columns (Is Active vs Employee Type), story 2026.4.19 refresh wording, no-copy rule).
- 1.0.0.76 (15 Dec 2026): HR All Users list upload works in the report (step 1 of making uploads work): file read in the browser, people counted by Department and Division (Email Id, Department, Division required; Is Active/Status optional; repeats and no-department rows left out), kept in this browser only; ADB Users card, headcount box and table (one row per division in the file) update straight away; active users and training keep each department's sample share for now; "Use sample data instead" clears it. Next steps: training report, site list, department/division list. Prototype web part 1.0.111.
- 1.0.0.77 (15 Dec 2026): eTraining completion upload works in the report (step 2): EDRMS courses with status Completed, once per person, matched by email to the uploaded HR list (HR must be uploaded first; HR upload now keeps email, department and division in the browser); completions not in the HR list left out and reported; Completed EDRMS training, completion rate and ADB Users table update straight away. Next: site list, department/division list. Prototype web part 1.0.112.
- 1.0.0.78 (15 Dec 2026): site list upload works in the report (step 3): each production row = one EDRMS site under its department and division (site name from "Site Name" or the URL), URL counted once, UAT/test (Production = No) and rows with no URL/Department left out and reported; replaces the sample sites in the EDRMS Sites card, every breakdown and the graph; Active Sites = Total Sites. Browser only. Next: department/division list. Prototype web part 1.0.113.
- 1.0.0.79 (15 Dec 2026): new upload "Department and division list" (step 4), expected columns until the client's file arrives (Department Code, Department Name, Division Name required; Department ID, Division ID, Division Code optional): every listed department and division shows (0 when empty), official name on hover over the code; departments not in the list kept. All four uploads now work in the prototype (browser only). Prototype web part 1.0.114.
- 16 Dec 2026: "Department and Division List (interim).xlsx" (Drive) in the upload format: 96 departments from the VLOOKUP OTHERS tab (Merged file v8) with divisions mapped from the HR list (Employees All User) by department code: 199 department-division rows, 60 departments with no division, 16 division rows under the 9 HR-only codes (ADBI, BDIR, BPMS, DOC, ITID, OPPP, SDCC, SG, TRANS), 9 divisions under two departments (BPCB, BRM, DCKD, SD1-TRA, SD2-DIG, SD3-HSD, SG-AFNR, SG-ENE, SG-HSD). IDs and division full names blank: to come from the client.
- 16 Dec 2026: interim department and division list re-checked against the other sources (VLOOKUP SITE, All Merged Data (Master), PostGre Raw, Utilization_Report_Dropdown): none adds a division for the 60 departments without HR divisions (only department-level sites, e.g. VPAC under VPAC); 6 extra divisions added for departments already listed (CSD: CSIS-FOS, CSRS-Admin, CSRS-People; PARD: NPRO; SARD: MLD, SASEC). Divisions for those 60 departments need the client's official list.
- 16 Dec 2026: "Department and Division List (interim).xlsx" in Drive replaced with the version the requester will use: their file plus the 4 HR-only codes missing before (ADBI, BDIR, ITID, TRANS) and the 6 divisions from other sources (CSD CSIS-FOS, CSRS-Admin, CSRS-People; PARD NPRO; SARD MLD, SASEC); 285 rows, 105 department codes; Notes sheet lists sources and open items. Tested: uploads cleanly in the prototype. Still from the client: IDs, division full names, divisions for 60 departments, the 9 HR codes, 9 divisions under two departments, 13 #N/A records.
- 16 Dec 2026: Department and Division List (interim): Notes sheet removed; new "Site List" sheet from the VLOOKUP SITE tab (Merged file v8): Site, URL, Site Name, Department, Division, Production (Full Name column left out); 955 rows, 104 distinct site URLs, 813 production rows. Replaced in Drive.
- 16 Dec 2026: Department and Division List (interim): site list split into two sheets: "Site List (by library)" (955 rows, one per library) and "Site List (by site)" (104 rows, one per site URL, with site name, department, division, production and number of libraries; no site has differing values across its libraries). Replaced in Drive.
- 16 Dec 2026: Department and Division List (interim): header filters added on all three sheets. Replaced in Drive.
- 1.0.0.80 (16 Dec 2026): Training Completion Rate now counts staff only: completed EDRMS training (staff) divided by staff in the HR list (Employee Type = Staff); consultants, contractors and others left out of the rate (real files: about 1,100 completed out of 4,803 staff). Headcount and active users still count everyone. If the HR file has no Employee Type column, everyone counts. Tooltip says the rate is against staff. Client to confirm the rule. Prototype web part 1.0.115.
- 16 Dec 2026: Department and Division List (interim): new sheet "HR and Training" combining the HR list (Employees All User) and the eTraining completion report, with only the columns the report needs: Email Id, Department, Division, Employee Type, Is Active, Completed EDRMS Training, Completed Date, EDRMS Course, Counted in Headcount, Counted in Completion Rate, Remarks. One row per person (12,715) plus 4 completions not in the HR list. Headcount 12,687; staff 4,801; staff who completed 1,100 (rate 22.9%). Holds personal data, kept in Drive only. Replaced in Drive.
- 16 Dec 2026: "HR and Training" sheet: Counted in Headcount, Counted in Completion Rate and Remarks are now formulas (they update when Is Active, Department or Employee Type is edited); summary box added (Headcount, Staff in rate, Staff who completed, Completion rate) with the same results: 12,687 / 4,801 / 1,100 / 22.9%. Replaced in Drive.
- 16 Dec 2026: "HR and Training" sheet re-saved with the formula results stored, so the values show when the file is opened (before, the formula columns looked blank until Excel recalculated). Correction: the sheet has 12,688 people (one row per email), not 12,715 (that was the HR row count). Replaced in Drive.
- 16 Dec 2026: "HR and Training" sheet formulas simplified: Counted in Headcount =IF(AND(E2="True",B2<>""),"Yes","No"); Counted in Completion Rate =IF(AND(I2="Yes",D2="Staff"),"Yes","No"). Same results (12,687 / 4,801 / 1,100 / 22.9%). Replaced in Drive.
- 16 Dec 2026: "HR and Training" sheet made an Excel table (HR_and_Training) so the formulas use column names instead of letters, e.g. Counted in Headcount =IF(AND([@[Is Active]]="True",[@Department]<>""),"Yes","No"); summary box uses the table columns too. Same results. Replaced in Drive.
- 1.0.0.81 (16 Dec 2026): Import: "HR All Users list" and "eTraining completion" replaced by one "HR and training list" upload (the HR and Training sheet format, one row per person). Required: Email Id, Department, Division, Employee Type, Is Active, Completed EDRMS Training; the Counted columns and Remarks are optional (the report works them out). Updates headcount (active, with a department), completed EDRMS training (staff with Completed = Yes) and completion rate (against staff) in one step. Tooltips updated: ADB Users card, breakdown boxes (headcount, active, inactive, completed, rate) and "Data up to" now name the HR and training list. Tested with a sample file: 290 people, 90 completed, 47.4%. Prototype web part 1.0.116.
- 16 Dec 2026: new file "Department and Division Tables.xlsx" (Drive): the interim list split into two tables as in the database design: Department (Department ID, Department Code, Department Name; 105 rows) and Division (Division ID, Division Code, Division Name, DepartmentId; 221 rows, plus a grey Department Code column to link them until the IDs arrive). IDs blank: to come from the client.
- 16 Dec 2026: Department and Division List (interim): the merged "Department and Division List" sheet replaced by two sheets: "Department" (Department ID, Department Code, Department Name, Remarks; 105 rows) and "Division" (Division ID, Division Code, Division Name, Department ID, Department Code to link until IDs arrive, Remarks; 221 rows). Other sheets unchanged. The separate "Department and Division Tables.xlsx" moved to the bin (not needed). Note: the report upload for the department and division list still expects the merged layout.
- 1.0.0.82 (16 Dec 2026): breakdown tables: the "All departments" total row stays fixed at the bottom while the department rows scroll under it (as in the developers' design), with an ADB Blue line above it. Prototype web part 1.0.117.
- 1.0.0.83 (16 Dec 2026): ADB Users breakdown table: first column headed "Departments" instead of "Sites" (its rows are departments and divisions only), as in the developers' design. Other breakdowns keep "Sites". Prototype web part 1.0.118.
- 16 Dec 2026: Department and Division List (interim): merged "Department and Division List" sheet restored (285 rows, the layout the report upload reads), with the separate "Department" and "Division" sheets kept beside it as two extra sheets. Replaced in Drive.
- 16 Dec 2026: "RAE_Utilization_Report_Status.pptx" (status deck; over 10 MB, so not uploaded from the session: requester to drag it into the Drive folder) updated to the latest decisions: title; page 2 quick links list the 5 manual files (links to add); slides 13 Active Users (Purview, table 17, client definition of 1 Dec) and 24 Records (IsDeleted = FALSE, declaration rate at the scan date), the two assigned to the requester; slide 11 ADB Users (consultants and contractors included, Employee Type added); slide 15 training (staff only, 1,100 / 4,801 = 22.9%); slide 20 documents weekly plus month-end; slide 28 share of physical formula fixed (Physical / Records Declared); data flow slides: manual files now Department and Division List, Site List, HR and Training List; site backfill proposed from the VLOOKUP SITE tab; titles of the Documents, Records and Physical flow slides fixed.
- 16 Dec 2026: status deck slide 13 (Active Users) corrected: the developers found Purview too heavy for now (test: about 200,000 entries for one site in one week); interim source the M365 SharePoint user activity report (covers all SharePoint sites, cannot be filtered to EDRMS sites); Purview (table 17) later after a resource upgrade; action: client to agree the interim report, AP to estimate Purview after the upgrade.
- 16 Dec 2026: status deck slide 13 notes now quote the developers' two suggestions (upgrade resources first; find another way for Active Users) and the interim proposal (M365 SharePoint user activity report, one row per user with last activity date, matched to the HR list); text set to 11 pt to fit.
- 16 Dec 2026: status deck slide 13: "DB Table Sources" now a bulleted list in the same style as the EDRMS Sites slides (M365 SharePoint user activity report (interim); 17 SiteUserDailyActivity (target, Purview); 11 EDRMSUsers (HR list)).
- 17 Dec 2026: new deck "Utilization Report Data Flow Diagrams.pptx" (Drive), made from the status deck: 5 slides, one data flow diagram per card (in the status deck all 5 were copies of the EDRMS Sites diagram). Each shows its own sources, database tables and links, with its card highlighted. Sites: Department and Division List, Site List (VLOOKUP SITE proposed), ACG daily -> 8, 9, 10. ADB Users: HR and Training List monthly -> 11; M365 SharePoint user activity report (interim) / Purview (target) -> 17, matched by email. Documents: ACG -> 10; Documents scan weekly plus month-end -> 12 (pending AP evaluation). Records: ACG -> 10; Records Declaration live -> 4 (IsDeleted = FALSE), 12 for the Declaration Rate. Physical: Records Declaration -> 4 (HasPhysical = Y). Every diagram: Department and Division List -> 8 and 9 (IDs from the client).
- 17 Dec 2026: "Utilization Report Data Flow Diagrams.pptx" rebuilt in the exact style of the original EDRMS Sites diagram (its own boxes, fonts, colours, blue internal arrows, italic labels, wording such as "Regular Manual Import Files", "File Templates", "Normalize with DivisionId", "Validate Dep : Div Relationship"); each card adds its own table beside the main one (17 SiteUserDailyActivity "Match by Email"; 12 EDRMSSiteUsage "Match by Site"; 4 Records "Match by SiteUrl"); Records notes that the Declaration Rate also uses 12 EDRMSSiteUsage. Replaced in Drive.
- 17 Dec 2026: Data Flow Diagrams, ADB Users slide: the interim source box now reads "Microsoft Graph – SharePoint User Activity Report, Frequency: Daily – Async (interim)" (the report is pulled through Microsoft Graph). Replaced in Drive.
- 17 Dec 2026: correction: the ADB Users diagram source box now reads "Microsoft Purview Audit Logs, Frequency: Daily – Async" with red note "Volume under review with developers; fallback: M365 SharePoint user activity report" (the requester meant Purview, not Microsoft Graph). Replaced in Drive.
- 17 Dec 2026: ADB Users diagram now shows the manual files only (Department and Division List; HR and Training List -> 11 EDRMSUsers): the Purview / activity report source and table 17 removed, as the ADB Users card uses only the manual file for now (requester). Replaced in Drive.
- 17 Dec 2026: Data Flow Diagrams, Documents slide: source box now "Microsoft Graph Documents Job, Frequency: Weekly (Fri) + Month-end", note "Copies the Cloud Management counting logic"; Records slide note updated to name the same job. Replaced in Drive.
- 18 Dec 2026: client provided the MDM organization extract (ADB organization master: Organization Id, Mnemonic, Name, Type, Parent, Effective dates, Active flag; 1,292 rows; saved to Drive). Used it to fill "Manual Files interim.xlsx" (the renamed interim list; replaces "Department and Division List (interim).xlsx" in Drive): Department ID = MDM Organization Id and official names for all 105 department codes (5 inactive in MDM: BPMS, DOC, OPPP, SDCC, SG); Division ID and names for 215 of 221 division rows (48 inactive in MDM; 6 not in MDM: CSIS-FOS, CSRS-Admin, CSRS-People, NPRO, MLD, SASEC); Division sheet Department ID from the department row; remarks note MDM type when not DEP/DIV (e.g. Field Office), inactive end dates, and where the MDM parent department differs (e.g. SD1-TRA under SD1, DCKD under DOCK, BRM under SARD). Finding: the HR list still uses codes that MDM shows as ended, which is the department ID change case the client raised. Site lists and HR and Training sheets unchanged.
- 18 Dec 2026: Manual Files interim: Department, Division and Department-Division (Merged) sheets rebuilt directly from the MDM extract: active DEP (36) plus BOD (type Board, kept for divisions BDA and BSS) = 37 departments; active DIV = 93 divisions, each under its department by following the MDM parent chain (remark when it sits under an office first); merged sheet 105 rows (12 departments with no active division); new blank columns Previous Department ID / Previous Division ID. Other sheets unchanged. Finding: the HR list uses codes outside DEP/DIV: as departments ITID (331 people, a DIV under ITD in MDM), ADBI (89, Subsidiary), SG (38, ended), BDIR (24, Board), BPMS (15, ended), OPR and VP offices (Management type), SDCC, DOC, OPPP (ended), PNRM (Field Office); as divisions 114 codes, mostly resident missions and offices (Field Office type, e.g. INRM, BRM, PRM) and units (e.g. CWRC, OMSF). Proposed: add Field Offices and Units as division rows, and map the other codes with the client.
- 18 Dec 2026: Manual Files interim rebuilt on the MDM structure (from the requester's latest copy): Department sheet 51 rows (36 active MDM departments; 5 ended departments still used in the HR list: BPMS, DOC, OPPP, SDCC, SG; 10 non-department codes used in the HR list: 7 Management (OPR, VP offices), 2 Board (BOD, BDIR), 1 Subsidiary (ADBI), flagged for the client); Division sheet 219 rows (active Divisions, Field Offices and Units under their MDM department via the parent chain, plus ended ones still used), with MDM Type and People in HR list columns; Merged sheet rebuilt the same way (report upload format plus MDM Type); new "HR Code Mapping" sheet: every department/division pair used in the HR list and site list, with the MDM department and division it matches. Result: 12,406 of 12,687 HR people (97.8%) match an active department; 65 under ended departments; 216 under codes that are not departments (ADBI, BOD, BDIR, President/VP offices); 103 of 104 sites match (VPAC is a Management office).
- 1.0.0.84 (18 Dec 2026): departments and divisions follow ADB's organization list (MDM extract). New services/org/mdmData.ts (generated) and mdmOrg.ts (resolveOrg, orgName). HR and training, site list and department list uploads place every code in the MDM structure: a division given as department moves under its department (ITID under ITD); field offices and units reporting to another division or office show under it (Samoa, Tonga, Tuvalu PCOs under SPSO; Vanuatu PCO under PLCO; CSIS-GR under CSIS); the Director General's office is skipped so resident missions stay their own rows; non-department codes (ADBI, BOD, BDIR, President and VP offices) grouped as "Other offices" (OTHERS). Department list upload reads Division Code. Sample data uses real departments (FIN->CTL, HRD->BPMSD, OAS->CSD, ERCD->ERDI, BRM->DOCK, SDCC->CCSD; ERO and NARO as field offices under SPD) and real divisions. Tested with the real interim file: 12,687 headcount, 1,100 completed, 22.9%; ITID under ITD; SPSO without SAM PCO; ADBI under OTHERS; CSIS without CSIS-GR; 42 production sites. Prototype web part 1.0.119.
- 1.0.0.85 (18 Dec 2026): sample data covers all 36 active MDM departments (20 added: ADBX, BIOC, CRPN, IED, NOM, OAG, OAI, OCRP, OMDP, OOMP, OPEC, ORM, OSPF, PPFD, SD1, SD2, SD3, SEC, TD, TRANS) with sample figures and sample sites under their real divisions; card totals unchanged (1,032 sites, 11,750 headcount, 3,473,000 documents, 21,646 records, 3,830 physical; the new departments take their share from the existing ones). Every breakdown shows 36 departments; uploads still map as in 1.0.0.84. Prototype web part 1.0.120.
- 20 Dec 2026: "Utilization Report Status - Presentation Script.docx" (Drive, 11 pages) for the status deck (RAE_Utilization_Report_Status_2): spoken script per slide (data flow for the five cards), then six pending items with client questions: (1) MDM as the basis (36 active departments; field offices and units shown as divisions; Other offices; ended departments; 97.8% HR match), (2) permanent internal EDRMSDeptId / EDRMSDivId with Previous Department/Division ID column and automatic mapping, (3) ADB Users staff vs consultants/contractors (Staff 4,803, Consultant 4,528, Contractor 2,625, ADBI 89, blank 670; completions 1,100 staff + 1 contractor; rate 22.9% staff-only vs ~9% everyone; End Date), (4) Active Users Purview limitations (volume ~200,000 entries per site per week, 180-day retention, permission, processing; mitigations; M365 report fallback limits), (5) Documents via Microsoft Graph with Cloud Management logic (weekly Friday + month-end, pending AP), (6) site-division backfill source; closing, likely questions, and slides to fix (15 rate base, 28 share of physical formula, table 15 vs 17 numbering).
- 20 Dec 2026: presentation script reformatted at the requester's request: straight script under "Slide N" headings (no minutes, no SAY/NOTE labels, no instructions or Q&A table); pending items kept as "Pending 1-6" after the slides, then a closing. Replaced in Drive (9 pages).
- 20 Dec 2026: presentation script rewritten: one script per slide (Slide 1 to Slide 30, no combined slides); pending items built into the slides where they belong (MDM basis and permanent EDRMS IDs in slide 7; site-division file in slide 8; staff/consultants/contractors and End Date in slide 11; Active Users Purview limitations in slide 13; training rate base in slide 15; Documents Graph job in slide 20; records refinements in slide 24); closing at slide 30. Replaced in Drive.
- 20 Dec 2026: check of HR list and production sites against MDM types. HR Department column: 35 departments (12,076 people), 5 ended departments (63), ITID is a Division (331), PNRM a Field Office (1), Management 39, Board 88, Subsidiary 89. HR Division column: 95 active divisions (9,077), 37 Field Office codes (1,217 people, all under the same department as in HR except one BRM entry under ITD; MDM puts BRM under SARD), 16 units (224), 42 ended divisions (375, e.g. ITFS 138, ITPM 47, CCRE 39), 16 department codes used as division (192, department-level staff), 11 department mismatches. Production sites (42): all under an MDM department except org_vpac (VPAC, Management); divisions: 15 Division, 13 Field Office, 2 Unit (CSPC), 8 department-level, 4 not in MDM (CSIS-FOS, CSRS-Admin, CSRS-People, SASEC) and 1 not in MDM (MLD).
- 20 Dec 2026: recount from EDRMS_Declared_Records_Merged v8 (VLOOKUP SITE tab): 955 library rows (813 Production = Yes, 142 No), 104 distinct site URLs: 42 production, 62 UAT/test, none mixed; each production site has one department and division. Matches the 42 production sites in Manual Files interim exactly. (Drive copy of the merged file is over 10 MB, so the uploaded v8 was used.)
- 1.0.0.86 (20 Dec 2026): sample based on the 42 production EDRMS sites (VLOOKUP SITE, Production = Yes): EDRMS Sites card 42; departments only the 11 with production sites (BPMSD, CSD 16, CWRD 5, OCRP, OOMP, OPEC, ORM, OSPF, SARD 8, SD1 3, SPD 3) plus Other offices (VPAC); real site names under their MDM divisions; proposed mapping for the 6 open sites applied in the sample and uploads (CSIS-FOS->CSIS, CSRS-Admin/People->CSRS, MLD->EMM, SASEC->SARD HQ, VPAC->Other offices); records, documents, physical and headcount totals unchanged as sample figures; Active Sites = Total Sites in the sample breakdowns. Prototype web part 1.0.121.
- 20 Dec 2026: Manual Files interim: new sheet "Production Sites (MDM)": the 42 production sites with MDM Department ID and name, MDM Division ID, the division they show under, MDM division name and type, match status and remarks (green matched, yellow proposed mapping, red not a department); summary: 26 matched, 10 department-wide, 5 division not in MDM with proposed mapping, 1 department not in MDM (VPAC). Other sheets unchanged. Replaced in Drive.
- 1.0.0.87 (20 Dec 2026): ADB Users sample figures from the HR and Training list (counts only per department/division, no names or emails; services/mock/hrSample.ts): headcount 12,687 across all 41 departments in the HR list (incl. departments with no site, e.g. ITD, SD3); completed EDRMS training 1,100 (staff); completion rate 22.9% (staff who completed / staff); active users still sample (0 where no sample site). Site-based breakdowns (Sites, Documents, Records, Physical) list only departments with sites. Prototype web part 1.0.122.
- 20 Dec 2026: presentation script revised for RAE_Utilization_Report_Status_3: slides 1-6 kept word for word; slides 7-30 rewritten to match the deck and latest decisions (slide 7: permanent EDRMSDeptId/EDRMSDivId with Previous ID column, 42 production sites cross-matched to MDM (26 matched, 10 department-wide, 5 labels not in MDM, 1 VPAC), URL naming rule for production sites; slide 8: action items status (MDM received, VLOOKUP SITE proposed); slides 11-18: combined HR and Training list, headcount 12,687 incl. departments without sites, staff-only rate 22.9%, Active Users pending Purview with 42 sites; slide 20: Graph job weekly on the 42 sites; slide 24: IsDeleted and scan-date rate; slide 28: share of physical formula). Replaced in Drive.
- 20 Dec 2026: RAE_Utilization_Report_Status_4: slides 7 and 8 recreated (sent in chat; 9.5 MB). Slide 7: DB sources with EDRMSDeptId/EDRMSDivId; notes 1.1 (Previous ID column), 1.2 (VLOOKUP SITE proposed), 2 (42 production sites cross-matched: 36 match incl. 10 department-wide, 5 labels not in MDM, 1 VPAC), new 3 (show only departments/divisions with sites or all MDM ones; ADB Users shows all with people); text 11.5 pt to fit. Slide 8: "Proposed Action Items - Status" with 4 items (department list received, division list received, VLOOKUP SITE proposed, backfill and Cloud Governance division selection proposed). Slide 8 is hidden in the requester's deck and left hidden.
- 21 Dec 2026: department/division import logic agreed by the requester: Download template gives the complete current list (not empty), columns EDRMSDeptId (system, read-only, own format e.g. D-001), ADBDeptId, DeptCode, DeptName (current), NewId, NewCode, NewName (client fills only when something changes; name-only change fills NewName only). On upload: EDRMSDeptId unchanged, ADB ID/code/name replaced, old ADB ID kept in the mapping with the change date. Same layout for divisions (EDRMSDivId, ADBDivId, DivCode, DivName, EDRMSDeptId, New columns). Open: new department (blank EDRMSDeptId row), ended department (Status column), merge, split. Replaces the earlier Previous Department ID idea.
- 21 Dec 2026: agreed: EDRMSDeptId / EDRMSDivId are non-editable. Downloaded file locks and greys EDRMSDeptId and the current ADB columns (only NewId, NewCode, NewName editable); upload validates every EDRMSDeptId against the database and rejects the file if one was changed or does not exist. Exception: a brand-new department row has a blank EDRMSDeptId and the system creates it.
- 21 Dec 2026: agreed: add an "Active" (Yes/No) column to both the department and the division import lists. A department or division no longer in use is set to No (never deleted, so its history stays under the same EDRMS ID); the system records the date. A missing row does not close a department. All current columns (EDRMS ID, ADB ID, code, name) are locked; changes go only in NewId, NewCode, NewName.
- 21 Dec 2026: delivered 1.0.0.88 (prototype web part 1.0.123): Department list and Division list are now two separate imports. "Download the current list" gives the complete list (36 departments with EDRMSDeptId D-001.., 158 divisions with EDRMSDivId V-001.., from the MDM extract). Upload checks every row before it can be imported: an edited or unknown EDRMS ID, or an edited current ADB ID/code/name, rejects the whole file with the row and reason. Active = No hides the department or division from the report; a row with a blank EDRMS ID is created as new; every change is kept with its date. Excel-side locking (greyed columns) is not in yet: needs a styling library; the upload check is the safeguard.
- 21 Dec 2026: delivered 1.0.0.89 (prototype web part 1.0.124): the downloaded Department list and Division list are now locked inside Excel. EDRMS ID and current ADB ID, code, name (and DeptCode for divisions) are greyed and locked with sheet protection (no password); header locked; Active (Yes/No dropdown), NewId, NewCode, NewName and new rows below stay editable. Protection without a password can be removed in Excel, so the upload check remains the safeguard.
- 21 Dec 2026: made a one-slide deck (new slide 10, same style as the status deck) listing the 4 EDRMS Sites card confirmations for the client: 42 production sites as the basis; production-site rule (URL org_/cty_ without demo/uat/test/sanity) or a site list with a Production column; proposed mapping of the 5 labels not in MDM; show only departments/divisions with sites or all with 0. Sent in chat.
- 21 Dec 2026: made a one-slide deck (same style) listing the ADB Users card confirmations for the client: headcount staff only or incl. consultants/contractors (12,687 now: Staff 4,801, Consultants 4,517, Contractors 2,620, ADBI 89, type blank 660); training rate staff only (1,100 / 4,801 = 22.9%); End Date check; Active Users daily Purview job in batches of sites, confirmed action types, limitation at thousands of sites (ADB may need extra resources or another source); non-department offices under Other offices; HR list upload frequency and owner. Also drafted a message to the client pre-empting the Active Users limitation. Sent in chat.
- 21 Dec 2026: updated the presentation script for the Status_5 deck (32 slides): renumbered; new slide 10 (EDRMS Sites confirmations) and slide 20 (ADB Users confirmations, with the critical Active Users limitation at 3,000–5,000 sites per the developers); slide 7 now describes the agreed import file (downloaded current list, locked EDRMS ID and current columns, NewId/NewCode/NewName, Active, blank ID for new rows) instead of the Previous ID column; slide 8 refers the 5 unmapped site labels to slide 10; slide 14 Active Users explains daily batches of sites (doable at 42 sites); closing lists the slide 10 and 20 decisions; HR table uses active counts.
- 21 Dec 2026: shortened the slide 7 script to follow the slide notes 1.1 to 1.3 (permanent EDRMS IDs with one example and the download-and-update file; MDM as basis; backfill from VLOOKUP SITE; division selection in Cloud Governance); 2 questions. Removed the MDM type and ID tables from that section.
- 21 Dec 2026: delivered 1.0.0.90 (prototype web part 1.0.125): Filtered results Users box (and chart Users bars) now adds up the Approximate ADB Headcount, matching the ADB Users card (12,687); it was adding the sample active users (9,699). Also noted: ADB Users lists all 41 departments with people, site cards list only the 12 with sites; confirmation drafted for slide 20 (departments without sites).
- 21 Dec 2026: delivered 1.0.0.91 (prototype web part 1.0.126): overview chart shows only departments with data for Sites/Documents/Records/Physical (12 in the sample), Users keeps all 41; PDF export splits a chart with more than 12 departments or 48 columns into pages of about 10 departments, each with title (page X of Y), departments covered, legend and its own axis (requester chose axis fitted to each page, after mockups). Checked: Documents PDF 1 page, Users 5 pages (1 and 3 months), Documents 12 months 2 pages, PowerPoint OK.
- 21 Dec 2026: fixed the Manual Files interim Department sheet, rows 43-52 (ADBI, Board, President and VP offices): "People in HR list" now shows the real active people (ADBI 89, BOD 64, BDIR 24, OPR 15, VPFR 7, other VP offices 4 each; 216 in total) instead of 0, and the remark says they are shown under "Other offices" pending client confirmation. Told the lead developer to import only the 36 active departments (rows 2-37); the ended and non-department rows are reference pending client confirmation.
- 21 Dec 2026: per the requester and the lead developer, ended departments (BPMS, DOC, OPPP, SDCC, SG) and ended divisions are removed from the Manual Files interim file (built from the requester's edited copy): Department sheet 46 rows (36 active + 10 other offices with real HR counts, 216 people, shown as "Other offices"); Division sheet 176 active rows (43 ended removed, incl. the 14 under the ended departments); Merged sheet 197 rows (44 removed); Production Sites (MDM) sheet put back. HR formulas unchanged (12,687; 4,801; 1,100). Note: HR people still on ended codes (65 by department, 386 by division) no longer match; client to update HR or confirm mapping.
- 21 Dec 2026: database discussion with the client, agreed points (email drafted for confirmation): (1) EDRMS Sites: all sites (production, UAT, test) loaded, report filtered to production; Active Sites = Total Sites until RAC lifecycle tagging; DepartmentId and DivisionId are system-generated static IDs (EDRMSDepartmentId), MDM Department and Division IDs stored for mapping only; division chosen by users in Cloud Governance from a dropdown after the department; Go Live Date and Handover Date columns added (empty for now, also in the import files). (2) ADB Users: Purview has a technical limitation at scale, so for this release Active Users uses the HR list IsActive column (interim); Approximate ADB Headcount and Completed EDRMS Training include staff, consultants and contractors. (3) Documents: use the EDRMSLibrary table, per library summed to site > division > department; EDRMSSiteUsage removed; weekly table temporary, monthly table shown once the monthly job runs, weekly records purged. (4) Records table: add DepartmentId, DivisionId and MDM Department and Division IDs. Lead developer confirmed the current structure already uses the system-generated ID as the key. Developers told: import only the 36 active departments and 176 active divisions (DIV, FO, U, SEC under an active department); MDM 322 = all active rows of every type.
- 22 Dec 2026: database design revisions (basis: Database_Design_Util_Reports_1 in Drive). Records: add DepartmentId, DivisionId (system IDs) and MdmDepartmentId, MdmDivisionId as a snapshot at declaration (requester chose to keep them). 8 Departments: primary key renamed DepartmentID (system-generated static ID); DepartmentID (ADB) renamed MdmDepartmentId (mapping only); DepartmentCode unique; new IsActive; import file uses the same column names as the table (DepartmentID read-only, MdmDepartmentId, DepartmentCode, DepartmentName, IsActive, NewMdmDepartmentId, NewDepartmentCode, NewDepartmentName). 9 Divisions: same pattern (DivisionID key, MdmDivisionId, DepartmentID matched by DepartmentCode, DivisionCode unique, IsActive). Units: option A chosen, no Units table or parent column in this release; the 18 units under a division are counted under their parent division (158 divisions); a Units table can be added when a Department > Division > Unit view is planned.
