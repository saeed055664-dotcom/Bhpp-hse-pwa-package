const SOURCE_MODULES = [
  { name: "Project Management & Controls", categories: ["HSE Project Plan", "Objectives & Targets", "Organization & Responsibilities", "Contractor Coordination", "HSE Budget & Resources", "Management Meeting", "Performance Monitoring"], statuses: ["Draft", "Under Review", "Approved", "In Progress", "Completed", "Closed"], fields: [{key:"referenceNo",label:"Reference Number"},{key:"department",label:"Department"},{key:"contractor",label:"Contractor"},{key:"responsible",label:"Responsible Person"},{key:"dueDate",label:"Target Date",type:"date"}] },
  { name: "HSE Management System", categories: ["HSE Policy", "ISO 45001:2018", "Legal Compliance", "HSE Procedure", "HSE Committee", "Management Review", "Internal Audit", "External Audit", "Continual Improvement"], statuses: ["Draft", "Under Review", "Approved", "Implemented", "Non-compliant", "Closed"], fields: [{key:"documentNo",label:"Document / Procedure No."},{key:"revision",label:"Revision"},{key:"owner",label:"Process Owner"},{key:"reviewDate",label:"Next Review Date",type:"date"}] },
  { name: "Risk Assessment & Work Planning", categories: ["HIRA", "JSA", "Risk Register", "Method Statement", "Activity Risk Assessment", "Rescue Plan", "SIMOPS", "Management of Change", "Dynamic Risk Assessment"], statuses: ["Draft", "Under Review", "Approved", "Controls Implemented", "Reviewed", "Closed"], fields: [{key:"task",label:"Task / Activity"},{key:"hazard",label:"Hazards"},{key:"initialRisk",label:"Initial Risk Rating"},{key:"controls",label:"Control Measures"},{key:"residualRisk",label:"Residual Risk Rating"},{key:"rescuePlan",label:"Rescue / Emergency Plan"},{key:"reviewedBy",label:"Reviewed / Approved By"}] },
  { name: "PTW & Isolation Management", categories: ["General Work Permit", "Hot Work Permit", "Confined Space Permit", "Work at Height Permit", "Excavation Permit", "Electrical Work Permit", "Lifting Permit", "Underground Work Permit", "Maintenance Permit", "LOTO & Energy Isolation", "Permit Suspension", "Permit Closure"], statuses: ["Draft", "Pending Authorization", "Issued", "Active", "Suspended", "Completed", "Closed", "Expired"], fields: [{key:"permitNo",label:"Permit Number"},{key:"validFrom",label:"Valid From",type:"datetime-local"},{key:"validUntil",label:"Valid Until",type:"datetime-local"},{key:"permitHolder",label:"Permit Holder"},{key:"issuer",label:"Permit Issuer"},{key:"isolations",label:"Isolation Points / Locks"},{key:"gasTest",label:"Gas Test Readings"},{key:"toolboxTalk",label:"TBT Completed (Yes/No)"},{key:"handover",label:"Handover / Closure Details"}] },
  { name: "Training & Competency", categories: ["Worker Induction", "Site Orientation", "Toolbox Talk", "Specialized Training", "Operator Competency", "Driver License Verification", "Rigger / Banksman Competency", "First Aid Training", "Emergency Response Training", "Refresher Training"], statuses: ["Planned", "Scheduled", "In Progress", "Completed", "Competency Verified", "Expired"], fields: [{key:"trainingTopic",label:"Training Topic"},{key:"trainer",label:"Trainer"},{key:"attendees",label:"Attendee Count",type:"number"},{key:"attendeeNames",label:"Worker Names / IDs"},{key:"certificateNo",label:"Certificate Number"},{key:"expiryDate",label:"Certificate Expiry",type:"date"},{key:"competency",label:"Competency Outcome"}] },
  { name: "Inspection & Audit", categories: ["General Site Inspection", "Equipment Inspection", "Electrical Tools Inspection", "Mechanical Tools Inspection", "Green Tag / Red Tag", "Scaffolding Inspection", "Ladder Inspection", "Lifting Equipment Inspection", "Vehicle Inspection", "PPE Inspection", "Fire Equipment Inspection", "Warehouse Inspection", "Contractor Inspection", "Environmental Inspection", "Audit Finding"], statuses: ["Planned", "Inspection in Progress", "Findings Raised", "Pending Action", "Pending Verification", "Verified", "Closed"], fields: [{key:"assetId",label:"Equipment / Vehicle ID"},{key:"serialNo",label:"Serial Number"},{key:"inspector",label:"Inspector"},{key:"inspectionDate",label:"Inspection Date",type:"date"},{key:"nextInspection",label:"Next Inspection Due",type:"date"},{key:"checkResult",label:"Inspection Result (Pass/Fail/NA)"},{key:"tagStatus",label:"Tag Status (Green/Red/Pending)"},{key:"defect",label:"Defect / Finding"},{key:"repairStatus",label:"Repair / Re-inspection Status"},{key:"approval",label:"Authorized Approval"}] },
  { name: "Incident, Near Miss & Medical Management", categories: ["Near Miss", "Incident", "Injury", "Medical Case", "First Aid Case", "Medical Treatment Case", "Lost Time Injury", "Property Damage", "Equipment Damage", "Environmental Incident", "Incident Investigation", "Root Cause Analysis", "Lessons Learned"], statuses: ["Reported", "Under Investigation", "Actions Open", "Pending Review", "Closed", "Reopened"], fields: [{key:"incidentRef",label:"Incident Reference"},{key:"incidentType",label:"Incident Type"},{key:"personInvolved",label:"Person / Contractor Involved"},{key:"injuryType",label:"Injury / Damage Details"},{key:"immediateCause",label:"Immediate Cause"},{key:"rootCause",label:"Root Cause"},{key:"witnesses",label:"Witnesses"},{key:"notificationTime",label:"Notification Time"},{key:"medicalFacility",label:"Medical Facility / Treatment"},{key:"notificationTo",label:"Notified To / Time"}] },
  { name: "Civil, Dam & Tunnelling Safety", categories: ["Dam Construction", "Diversion Tunnel", "Intake Works", "Excavation & Earthworks", "Underground Tunnelling", "Adit / Shaft Operations", "Rock Bolting", "Scaling & Ground Support", "Lattice Girder Installation", "Concrete Works", "Rebar & Formwork", "Grouting", "Blasting (if applicable)", "Water Ingress / Flooding", "Crusher & Aggregate"], statuses: ["Planned", "Controls Verified", "Work in Progress", "On Hold", "Completed", "Closed"], fields: [{key:"workFront",label:"Work Front / Chainage"},{key:"groundCondition",label:"Ground Condition"},{key:"supportSystem",label:"Ground Support Installed"},{key:"ventilation",label:"Ventilation Status"},{key:"waterIngress",label:"Water Ingress / Pumping"},{key:"escapeRoute",label:"Emergency Escape Route"}] },
  { name: "Mechanical, Electrical & Commissioning Safety", categories: ["Mechanical Maintenance", "Electrical Maintenance", "Pumps & Motors", "Welding & Gas Cutting", "Electrical Installation", "Switchyard / HV", "Generators & Transformers", "Cable & Distribution", "Machine Guarding", "Hydraulic / Pneumatic Systems", "Pressure Systems", "Rotating Machinery", "Testing & Commissioning", "Mechanical / Electrical LOTO"], statuses: ["Planned", "Isolation Requested", "Isolated / LOTO Applied", "Work in Progress", "Testing", "Completed", "Closed"], fields: [{key:"plantAsset",label:"Plant / Asset ID"},{key:"energySource",label:"Energy Sources"},{key:"isolationRef",label:"Isolation / LOTO Reference"},{key:"testProcedure",label:"Test Procedure"},{key:"competentPerson",label:"Competent Person"},{key:"commissioningStage",label:"Commissioning Stage"}] },
  { name: "Plant, Lifting, Transport & Warehouse", categories: ["Heavy Vehicle Register", "Vehicle Pre-Start Inspection", "Mobile Plant Inspection", "Crane / Forklift", "Lifting Plan & Accessories", "Traffic Management", "Journey Management", "Mechanical Equipment Register", "Equipment Defect / Tagging", "Material Receiving", "Warehouse & Store Inspection", "Chemical / Gas Storage", "PPE Stock & Issue", "Material Handling"], statuses: ["Registered", "Inspection Due", "Operational", "Defect Found", "Red Tagged / Out of Service", "Under Repair", "Awaiting Re-inspection", "Released for Use", "Quarantined", "Rejected", "Disposed"], fields: [{key:"assetId",label:"Asset / Vehicle / Material ID"},{key:"assetType",label:"Type / Category"},{key:"serialNo",label:"Serial / Registration Number"},{key:"ownerContractor",label:"Owner / Contractor"},{key:"operator",label:"Operator / Storekeeper"},{key:"quantity",label:"Quantity",type:"number"},{key:"unit",label:"Unit"},{key:"supplier",label:"Supplier"},{key:"receivedDate",label:"Received Date",type:"date"},{key:"storageLocation",label:"Storage Location"},{key:"sdsExpiry",label:"SDS / Expiry Date",type:"date"},{key:"prestartResult",label:"Pre-start / Inspection Result"},{key:"defects",label:"Defects / Damage"},{key:"repairDetails",label:"Repair / Quarantine Details"},{key:"reinspection",label:"Re-inspection Approval"}] },
  { name: "Emergency, Fire, Rescue & Business Continuity", categories: ["Emergency Response Plan", "Fire Prevention", "Fire Extinguisher Inspection", "Hydrant System", "Hooter / Alarm", "First Aid / Ambulance", "Underground Rescue", "Confined Space Rescue", "Evacuation", "Assembly Point", "Emergency Drill", "Emergency Communication", "Business Continuity"], statuses: ["Planned", "Ready", "Drill in Progress", "Action Required", "Reviewed", "Closed"], fields: [{key:"scenario",label:"Emergency Scenario"},{key:"responseTeam",label:"Response Team"},{key:"assemblyPoint",label:"Assembly Point"},{key:"equipmentStatus",label:"Emergency Equipment Status"},{key:"drillDate",label:"Drill Date",type:"date"},{key:"lessons",label:"Lessons / Improvement Actions"}] },
  { name: "Occupational Health & Welfare", categories: ["Medical Fitness", "Health Surveillance", "Dust / Silica Exposure", "Noise Exposure", "Heat / Cold Stress", "Fatigue Management", "Manual Handling", "Drinking Water", "Sanitation / Welfare", "Worker Welfare Inspection", "Occupational Hygiene Monitoring"], statuses: ["Planned", "Compliant", "Exposure Identified", "Controls Applied", "Fit for Work", "Non-compliant", "Closed"], fields: [{key:"workerId",label:"Worker ID / Name"},{key:"healthTopic",label:"Health / Welfare Topic"},{key:"exposureType",label:"Exposure Type"},{key:"monitoringResult",label:"Monitoring Result"},{key:"medicalReferral",label:"Medical Referral / Follow-up"},{key:"welfareIssue",label:"Welfare Issue"}] },
  { name: "HSE Documentation & Records", categories: ["HSE Document Register", "Approved Procedures", "Inspection Checklists", "Equipment Certificates", "Vehicle Documents", "Training Certificates", "Safety Data Sheets", "Permit Records", "Risk Assessment Documents", "Method Statements", "Photographic Evidence", "Revision Control", "Registers & Archives"], statuses: ["Draft", "Under Review", "Approved", "Superseded", "Archived", "Closed"], fields: [{key:"documentNo",label:"Document Number"},{key:"revision",label:"Revision"},{key:"documentOwner",label:"Document Owner"},{key:"approval",label:"Approval"},{key:"effectiveDate",label:"Effective Date",type:"date"},{key:"reviewDate",label:"Next Review Date",type:"date"}] },
  { name: "HSE Reporting & KPI", categories: ["Daily HSE Report", "Weekly HSE Report", "Monthly HSE Report", "Site-wise Report", "Department-wise Report", "Contractor-wise Report", "Inspection Statistics", "Observation Statistics", "PTW Statistics", "Training Statistics", "PPE Compliance", "Equipment Status", "Incident Statistics", "Corrective Action Status", "Environmental Statistics", "HSE KPI"], statuses: ["Draft", "Generated", "Under Review", "Approved", "Issued", "Closed"], fields: [{key:"reportPeriod",label:"Reporting Period"},{key:"manHours",label:"Man-hours",type:"number"},{key:"workforce",label:"Average Workforce",type:"number"},{key:"inspections",label:"Inspections",type:"number"},{key:"toolboxTalks",label:"TBT Sessions",type:"number"},{key:"openActions",label:"Open Corrective Actions",type:"number"},{key:"preparedBy",label:"Prepared By"},{key:"reviewedBy",label:"Reviewed By"}] },
  { name: "HSE Observation Management", categories: ["Good Observation", "Positive Safety Practice", "Safety Improvement Suggestion", "Unsafe Act", "Unsafe Condition", "Hazard Identification", "At-Risk Behaviour", "Stop Work Intervention"], statuses: ["Reported", "Assigned", "Action in Progress", "Pending Verification", "Verified", "Closed", "Reopened"], fields: [{key:"observationRef",label:"Observation Reference"},{key:"observationType",label:"Observation Type"},{key:"hazardSource",label:"Hazard / Unsafe Practice"},{key:"personOrTeam",label:"Person / Team Involved"},{key:"immediateControl",label:"Immediate Control Taken"},{key:"positiveAction",label:"Good Practice / Improvement"},{key:"actionOwner",label:"Action Owner"},{key:"actionDueDate",label:"Action Due Date",type:"date"}] },
  { name: "Daily HSE Logbook", categories: ["Morning Briefing", "Daily Site Monitoring", "PTW Review", "Site Inspection Round", "Good / Bad Observation Summary", "Unsafe Act / Condition Follow-up", "Toolbox Talk Summary", "Training Activity", "High-Risk Work Monitoring", "Emergency Readiness Check", "Environmental Monitoring", "Evening Handover"], statuses: ["Draft", "Submitted", "Reviewed", "Action Required", "Approved", "Closed"], fields: [{key:"shift",label:"Shift (Day / Night)"},{key:"workforce",label:"Workforce on Site",type:"number"},{key:"activitiesMonitored",label:"Activities / Work Fronts Monitored"},{key:"permitsChecked",label:"Permits Checked",type:"number"},{key:"inspectionsCompleted",label:"Inspections Completed",type:"number"},{key:"tbtTopic",label:"TBT / Briefing Topic"},{key:"keyIssues",label:"Key Issues / Good Practices"},{key:"handoverTo",label:"Handover To / Next Shift"}] },
  { name: "Corrective Action Management", categories: ["Inspection Finding", "Observation Action", "Incident Action", "Audit Non-Conformity", "PTW Deficiency", "Equipment Defect", "Environmental Action", "Management Review Action"], statuses: ["Open", "Assigned", "In Progress", "Pending Evidence", "Pending Verification", "Verified", "Closed", "Overdue", "Reopened"], fields: [{key:"actionRef",label:"Corrective Action Reference"},{key:"sourceRecordId",label:"Source Record Reference"},{key:"findingDescription",label:"Finding / Root Cause"},{key:"immediateCorrection",label:"Immediate Correction"},{key:"preventiveAction",label:"Corrective / Preventive Action"},{key:"actionOwner",label:"Responsible Person"},{key:"actionDueDate",label:"Target Completion Date",type:"date"},{key:"verificationBy",label:"Verified By"},{key:"closureDate",label:"Closure Date",type:"date"}] },
  { name: "PPE Management", categories: ["PPE Register", "PPE Issue", "PPE Return", "PPE Inspection", "PPE Replacement", "PPE Stock Control", "PPE Non-Compliance", "Specialized PPE Assessment"], statuses: ["In Stock", "Issued", "Returned", "Inspection Due", "Replacement Due", "Damaged", "Quarantined", "Disposed", "Closed"], fields: [{key:"workerId",label:"Worker ID / Name"},{key:"ppeItem",label:"PPE Item / Specification"},{key:"ppeSize",label:"Size / Fit"},{key:"issueQty",label:"Quantity",type:"number"},{key:"issueDate",label:"Issue Date",type:"date"},{key:"expiryDate",label:"Expiry / Replacement Date",type:"date"},{key:"returnCondition",label:"Return / Damage Condition"},{key:"stockBalance",label:"Stock Balance",type:"number"},{key:"issuedBy",label:"Issued By"}] },
  { name: "Environmental Management", categories: ["Environmental Aspect Review", "Environmental Monitoring", "Waste Management", "Chemical / Spill Management", "Dust Suppression", "Wastewater / Sedimentation", "Noise / Vibration Monitoring", "Water Quality", "Fuel / Oil Storage", "Environmental Incident", "Rehabilitation / Restoration"], statuses: ["Planned", "Compliant", "Issue Identified", "Controls Applied", "Action Required", "Verified", "Closed"], fields: [{key:"environmentalAspect",label:"Environmental Aspect"},{key:"monitoringLocation",label:"Monitoring Location"},{key:"monitoringResult",label:"Monitoring Result"},{key:"wasteType",label:"Waste Type / Quantity"},{key:"disposalMethod",label:"Disposal / Treatment Method"},{key:"spillDetails",label:"Spill / Release Details"},{key:"permitReference",label:"Environmental Permit / Reference"}] }
];

// Keep the familiar 14-module BHPP dashboard while nesting all newer workflows inside the correct parent module.
const MODULE_GROUPS = [
  ["Project Management & Controls", ["Project Management & Controls"]],
  ["HSE Management System", ["HSE Management System", "Corrective Action Management"]],
  ["Risk Assessment & Work Planning", ["Risk Assessment & Work Planning"]],
  ["PTW & Isolation Management", ["PTW & Isolation Management"]],
  ["Training & Competency", ["Training & Competency"]],
  ["Inspection & Audit", ["Inspection & Audit"]],
  ["Incident, Near Miss & Medical Management", ["Incident, Near Miss & Medical Management", "HSE Observation Management"]],
  ["Civil, Dam & Tunnelling Safety", ["Civil, Dam & Tunnelling Safety"]],
  ["Mechanical, Electrical & Commissioning Safety", ["Mechanical, Electrical & Commissioning Safety"]],
  ["Plant, Lifting, Transport & Warehouse", ["Plant, Lifting, Transport & Warehouse"]],
  ["Emergency, Fire, Rescue & Business Continuity", ["Emergency, Fire, Rescue & Business Continuity"]],
  ["Occupational Health, Welfare & Environment", ["Occupational Health & Welfare", "PPE Management", "Environmental Management"]],
  ["HSE Documentation & Records", ["HSE Documentation & Records"]],
  ["HSE Reporting & KPI", ["HSE Reporting & KPI", "Daily HSE Logbook"]]
];
const MODULE_ALIASES = Object.fromEntries(MODULE_GROUPS.flatMap(([target, sources]) => sources.map(source => [source, target])));
const MODULES = MODULE_GROUPS.map(([name, sources]) => {
  const parts = sources.map(source => SOURCE_MODULES.find(module => module.name === source)).filter(Boolean);
  const unique = key => [...new Set(parts.flatMap(part => part[key] || []))];
  const fields = new Map();
  parts.forEach(part => (part.fields || []).forEach(field => { if (!fields.has(field.key)) fields.set(field.key, field); }));
  return {
    name,
    categories: unique("categories"),
    statuses: unique("statuses"),
    fields: [...fields.values()]
  };
});

// Shared traceability fields are attached only to modules where they are operationally relevant.
const ACTIVITY_LINK_FIELDS = [
  { key: "linkedPermitNo", label: "Linked PTW / Permit Number" },
  { key: "linkedRiskAssessment", label: "Linked HIRA / JSA / RA Reference" },
  { key: "linkedMethodStatement", label: "Linked Method Statement Reference" }
];
const ACTION_TRACKING_FIELDS = [
  { key: "actionOwner", label: "Corrective Action Responsible Person" },
  { key: "actionDueDate", label: "Corrective Action Due Date", type: "date" },
  { key: "actionStatus", label: "Corrective Action Status (Open / In Progress / Verified / Closed)" },
  { key: "verificationBy", label: "Close-out Verified By" },
  { key: "closureDate", label: "Verified Closure Date", type: "date" },
  { key: "evidenceReference", label: "Closure Evidence / Document Reference" }
];
const MODULE_FIELD_GROUPS = {
  activityLinks: new Set([
    "Risk Assessment & Work Planning", "PTW & Isolation Management", "Inspection & Audit",
    "Incident, Near Miss & Medical Management", "HSE Reporting & KPI",
    "Civil, Dam & Tunnelling Safety", "Mechanical, Electrical & Commissioning Safety",
    "Plant, Lifting, Transport & Warehouse", "Emergency, Fire, Rescue & Business Continuity",
    "HSE Management System", "Occupational Health, Welfare & Environment"
  ]),
  actionTracking: new Set([
    "Inspection & Audit", "Incident, Near Miss & Medical Management",
    "HSE Reporting & KPI", "HSE Management System", "Occupational Health, Welfare & Environment",
    "Emergency, Fire, Rescue & Business Continuity"
  ])
};
MODULES.forEach((module) => {
  const existing = new Set((module.fields || []).map((field) => field.key));
  const relevant = [
    ...(MODULE_FIELD_GROUPS.activityLinks.has(module.name) ? ACTIVITY_LINK_FIELDS : []),
    ...(MODULE_FIELD_GROUPS.actionTracking.has(module.name) ? ACTION_TRACKING_FIELDS : [])
  ];
  module.fields = [...(module.fields || []), ...relevant.filter((field) => !existing.has(field.key))];
});

const CHECKLISTS = [
  "Electrical DB enclosure, earthing and RCD", "Cable condition and protection", "LOTO isolation and test for dead", "Conveyor guards and emergency stops", "Crusher plant access and guarding", "Scaffold tag, platform and access", "Ladder condition and secure footing", "Harness, lanyard and anchorage", "Fire extinguisher condition and access", "Gas cylinder segregation and restraints", "Welding machine, leads and flashback arrestors", "Lifting gear identification and certification", "Crane outrigger, load chart and exclusion zone", "Vehicle brakes, steering and tyres", "Reverse alarm, camera, horn and lights", "Seat belts, mirrors and fire extinguisher", "Hydraulic leaks and mechanical defects", "PPE condition, suitability and fit", "Chemical labels, SDS and spill containment", "Warehouse stacking, racking and aisles", "Cement / material storage and weather protection", "Tunnel ventilation and gas monitoring", "Ground support, scaling and rockfall", "Water ingress, pumping and escape route", "Housekeeping, walkways and waste segregation", "Drinking water, sanitation and welfare"
];
const CHECKLIST_TEMPLATES = {
  "General Site Inspection": ["Work area housekeeping and access", "Barricading and warning signs", "PPE compliance", "PTW and approved work scope", "RA/JSA and method statement available", "Tools and equipment condition", "Emergency access and rescue arrangements", "Environmental controls and waste management"],
  "Equipment Inspection": ["Equipment ID and inspection status", "Body/frame and structural condition", "Guards and moving parts protection", "Controls, switches and emergency stop", "Leaks, cables and connections", "Maintenance and service record", "Operator authorization", "Defects tagged and reported"],
  "Electrical Tools Inspection": ["Tool body and casing condition", "Cable insulation and strain relief", "Plug and connector condition", "Earthing / double insulation", "RCD protection where required", "Guard and accessories fitted", "Switch and trigger operation", "Inspection label and test status"],
  "Mechanical Tools Inspection": ["Tool body, handle and grip", "Moving parts and guards", "Disc, blade or attachment condition", "Correct rated accessories fitted", "Power lead / hose condition", "Trigger, switch and emergency stop", "Maintenance and inspection status", "Safe storage and operator competency"],
  "Scaffolding Inspection": ["Base plates and firm foundation", "Standards, ledgers and bracing", "Ties and overall stability", "Platforms fully decked and secured", "Guardrails and mid-rails", "Toe boards and falling-object protection", "Safe access ladder or stair", "Inspection tag and handover status"],
  "Ladder Inspection": ["Stiles and rails free from damage", "Rungs/steps secure and clean", "Feet and anti-slip condition", "Locks, hinges and spreaders", "Correct ladder type and height", "Secure footing and tie-off", "Safe angle and access clearance", "Inspection status and identification"],
  "Lifting Equipment Inspection": ["Valid certificate and unique ID", "SWL marking legible", "Hooks and safety latches", "Wire rope / chain condition", "Slings, shackles and connectors", "No deformation, cracks or corrosion", "Inspection colour code current", "Defective gear segregated/tagged"],
  "Vehicle Inspection": ["Brakes and steering", "Tyres, wheels and wheel nuts", "Headlights, indicators and brake lights", "Horn, reverse alarm and camera", "Seat belts and mirrors", "Fire extinguisher and first aid kit", "Leaks and visible mechanical defects", "Driver licence and vehicle authorization"],
  "PPE Inspection": ["Correct PPE type for task hazard", "Physical condition and damage", "Correct size, fit and compatibility", "Expiry date / service life", "Cleanliness and hygiene", "Certification/standard marking", "Issue and replacement record", "Worker trained in correct use"],
  "Fire Equipment Inspection": ["Correct equipment type and location", "Access clear and signage visible", "Pressure gauge / indicator normal", "Safety pin and tamper seal", "Hose, nozzle and body condition", "Inspection/service date current", "Mounting and bracket secure", "Defect reported and equipment available"],
  "Warehouse Inspection": ["Safe stacking and load stability", "Racking condition and load limits", "Aisles and exits unobstructed", "Fire protection and access", "Electrical panels and cables safe", "Chemical segregation and SDS", "Spill kit and secondary containment", "Housekeeping and waste segregation"],
  "Environmental Inspection": ["Waste segregation and labelled bins", "Dust suppression controls", "Noise controls and monitoring", "Fuel/oil spill prevention", "Drainage and sediment control", "Wastewater discharge controls", "Chemical storage and spill kit", "Environmental records and corrective actions"],
  "Green Tag / Red Tag": ["Asset identity and unique ID verified", "Physical condition and structural integrity", "Guards and safety devices fitted", "Electrical cable, plug and earthing condition", "Controls, emergency stop and interlocks", "Inspection and maintenance records current", "Competent operator / user confirmed", "Defects recorded and tag status applied"],
  "PPE Inspection": ["Correct PPE selected for task hazards", "Condition free from damage or deterioration", "Correct fit, size and compatibility", "Certification and standard markings legible", "Expiry / service life within limit", "Cleanliness and hygiene acceptable", "Issue / inspection record updated", "Defective PPE removed from service"]
};

const CLOSED_STATUSES = new Set(["completed", "closed", "verified", "competency verified", "approved", "archived", "handed over", "resolved", "compliant", "safe to proceed", "released for use", "energized", "fit for work", "test passed", "tagged / safe for use"]);
const UI_TEXT = {
  en: {
    liveProject: "PROJECT HSE · BALAKOT", welcomeTitle: "Safety Starts with Us.",
    welcomeSubtitle: "A clearer view of site safety. One place for every inspection, permit, incident and action.",
    welcomeNote: "Protecting People. Building Safety.", welcomeVersion: "HEALTH · SAFETY · ENVIRONMENT",
    quickAccess: "QUICK ACCESS", quickActions: "What do you need to record?", quickHint: "Choose a common HSE task",
    quickIncident: "Report an incident", quickIncidentNote: "Incident · Near miss · Unsafe condition",
    quickInspection: "Start an inspection", quickInspectionNote: "Site · equipment · compliance",
    quickObservation: "Report an observation", quickObservationNote: "Good practice · Unsafe act · Unsafe condition",
    quickPermit: "Create a work permit", quickPermitNote: "Hot work · confined space · LOTO",
    quickTraining: "Log a toolbox talk", quickTrainingNote: "TBT · induction · competency",
    dashboard: "Dashboard", modules: "HSE MODULES", localStorage: "Device storage", deviceOnly: "Stored on this device",
    language: "Language", projectTitle: "BALAKOT HYDRO POWER PROJECT · CGGC", newRecord: "New record", jsonBackup: "JSON Backup",
    importJson: "Import JSON", csvExport: "CSV Export", riskOverview: "Risk overview", riskBreakdown: "Records by risk level",
    moduleActivity: "Module activity", modulesByRecords: "Modules with the most records", records: "HSE Records",
    searchRecords: "Search records...", allModules: "All modules", allStatus: "All statuses", recordActivity: "Record / activity",
    module: "Module", location: "Location", risk: "Risk", status: "Status", date: "Date", actions: "Actions",
    noRecords: "No records yet", emptyRecordsHelp: "Add an HSE record or adjust your search and filters.",
    createFirstRecord: "Create your first record", footerNote: "BHPP HSE v26.0.2 · Offline-ready · Cloud sync is available after secure project setup and login.",
    recordEyebrow: "BHPP · HSE RECORD", newRecordTitle: "New HSE record", editRecordTitle: "Edit HSE record",
    hseModule: "HSE Module", category: "Category", activity: "Activity", riskLevel: "Risk Level", time: "Time",
    reporter: "Reporter", description: "Description", correctiveAction: "Corrective / Closure Action", attachments: "Attachments",
    imageHelp: "Images are compressed and stored in this browser. Each image must be under 8 MB.",
    inspectionChecklist: "Inspection checklist", checklistHelp: "Each failed item creates a separate Unsafe Condition follow-up.",
    cancel: "Cancel", saveRecord: "Save record", recordDetails: "RECORD DETAILS", delete: "Delete", edit: "Edit", close: "Close",
    activityPlaceholder: "e.g. Daily site inspection", locationPlaceholder: "e.g. Tunnel, powerhouse",
    namePlaceholder: "Name", descriptionPlaceholder: "Describe the observation, work, or issue",
    actionPlaceholder: "Action taken, responsible person, or closure notes", notChecked: "Not checked", pass: "Pass",
    fail: "Fail", notApplicable: "N/A", image: "Image", viewRecord: "View details",
    statsTotal: "Total HSE records", statsLocal: "Saved in this browser", statsOpen: "Open work", statsAttention: "Requires attention or action",
    statsClosed: "Closed / completed", statsDone: "Completed or closed", statsHigh: "High / critical risk", statsHighNote: "High and Critical records",
    noActivity: "No module activity yet. Add a new record.", recordsShown: "{count} records shown",
    importConfirm: "Found {count} records. Merge these into the current records?",
    importSuccess: "{count} records imported.", importError: "Import failed: {error}",
    deleteConfirm: "Permanently delete this record?", deleteError: "Could not delete record: {error}",
    storageReadError: "Could not read local records: {error}", recordSaveError: "Could not save the record.",
    emptyBackupError: "Invalid JSON backup; a records array with record IDs is required.",
    projectDashboard: "Daily HSE activity summary and record management.",
    moduleSubtitle: "Records, search, and management for this module.",
    titleDashboard: "HSE Dashboard", titleRecords: "HSE Records", savedRecord: "Record saved",
    jsonBackupFile: "BHPP HSE Backup", csvFile: "BHPP HSE Records", reportDate: "Date",
    moduleDetail: "Module Details", checklist: "Checklist", imageCount: "Image Count", createdAt: "Created At", updatedAt: "Updated At",
    imageTooLarge: "{name}: image must be under 8 MB.", imageReadError: "Could not read image: {name}",
    imageFormatError: "Unsupported image format: {name}"
  },
  ur: {
    liveProject: "پراجیکٹ HSE · بالاکوٹ", welcomeTitle: "Safety Starts with Us",
    welcomeSubtitle: "سائٹ سیفٹی کی واضح تصویر—معائنہ، پرمٹ، حادثہ اور corrective action ایک جگہ۔",
    welcomeNote: "Protecting People. Building Safety.", welcomeVersion: "صحت · سیفٹی · ماحول",
    quickAccess: "فوری رسائی", quickActions: "آپ کیا ریکارڈ کرنا چاہتے ہیں؟", quickHint: "عام HSE کام منتخب کریں",
    quickIncident: "حادثہ رپورٹ کریں", quickIncidentNote: "حادثہ · Near Miss · غیر محفوظ حالت",
    quickInspection: "معائنہ شروع کریں", quickInspectionNote: "سائٹ · آلات · تعمیل",
    quickObservation: "سیفٹی مشاہدہ رپورٹ کریں", quickObservationNote: "اچھا عمل · غیر محفوظ عمل · غیر محفوظ حالت",
    quickPermit: "Work Permit بنائیں", quickPermitNote: "Hot Work · Confined Space · LOTO",
    quickTraining: "Toolbox Talk درج کریں", quickTrainingNote: "TBT · انڈکشن · قابلیت",
    dashboard: "ڈیش بورڈ", modules: "HSE ماڈیولز", localStorage: "ڈیوائس اسٹوریج", deviceOnly: "اسی ڈیوائس میں محفوظ",
    language: "زبان", projectTitle: "بالاکوٹ ہائیڈرو پاور پراجیکٹ · CGGC", newRecord: "نیا ریکارڈ", jsonBackup: "JSON بیک اپ",
    importJson: "JSON درآمد کریں", csvExport: "CSV برآمد", riskOverview: "خطرات کا جائزہ", riskBreakdown: "Risk Level کے مطابق ریکارڈز",
    moduleActivity: "ماڈیول سرگرمی", modulesByRecords: "زیادہ ریکارڈ والے ماڈیولز", records: "HSE ریکارڈز",
    searchRecords: "ریکارڈ تلاش کریں...", allModules: "تمام ماڈیولز", allStatus: "تمام Status", recordActivity: "ریکارڈ / سرگرمی",
    module: "ماڈیول", location: "مقام", risk: "خطرہ", status: "حالت / Status", date: "تاریخ", actions: "اقدامات",
    noRecords: "ابھی کوئی ریکارڈ نہیں", emptyRecordsHelp: "نیا HSE ریکارڈ شامل کریں یا Search / Filter تبدیل کریں۔",
    createFirstRecord: "پہلا ریکارڈ بنائیں", footerNote: "BHPP HSE v26.0.2 · Offline-ready · Cloud sync کے لیے project setup اور login ضروری ہے۔",
    recordEyebrow: "BHPP · HSE ریکارڈ", newRecordTitle: "نیا HSE ریکارڈ", editRecordTitle: "ریکارڈ میں ترمیم",
    hseModule: "HSE ماڈیول", category: "زمرہ", activity: "سرگرمی", riskLevel: "خطرے کی سطح", time: "وقت",
    reporter: "رپورٹ کنندہ", description: "تفصیلات", correctiveAction: "اصلاحی / بندش کا اقدام", attachments: "تصاویر / فائلیں",
    imageHelp: "تصاویر compress ہو کر اسی browser میں محفوظ ہوں گی۔ ہر تصویر 8 MB سے کم ہونی چاہیے۔",
    inspectionChecklist: "معائنہ چیک لسٹ", checklistHelp: "ہر Fail آئٹم کے لیے الگ Unsafe Condition follow-up ریکارڈ بنے گا۔",
    cancel: "منسوخ", saveRecord: "ریکارڈ محفوظ کریں", recordDetails: "ریکارڈ کی تفصیل", delete: "حذف کریں", edit: "ترمیم کریں", close: "بند کریں",
    activityPlaceholder: "مثلاً روزانہ سائٹ معائنہ", locationPlaceholder: "مثلاً ٹنل، پاور ہاؤس",
    namePlaceholder: "نام", descriptionPlaceholder: "مشاہدے، کام یا مسئلے کی تفصیل لکھیں",
    actionPlaceholder: "اقدام، ذمہ دار شخص یا closure notes", notChecked: "چیک نہیں کیا", pass: "درست",
    fail: "ناکام", notApplicable: "لاگو نہیں", image: "تصویر", viewRecord: "تفصیل دیکھیں",
    statsTotal: "کل HSE ریکارڈز", statsLocal: "اسی browser میں محفوظ", statsOpen: "کھلے کام", statsAttention: "توجہ یا اقدام درکار",
    statsClosed: "بند / مکمل", statsDone: "مکمل یا بند شدہ", statsHigh: "High / Critical خطرہ", statsHighNote: "High اور Critical ریکارڈز",
    noActivity: "ابھی کوئی ماڈیول سرگرمی نہیں۔ نیا ریکارڈ شامل کریں۔", recordsShown: "{count} ریکارڈ دکھائے جا رہے ہیں",
    importConfirm: "{count} ریکارڈز ملے۔ کیا انہیں موجودہ ریکارڈز میں شامل کریں؟",
    importSuccess: "{count} ریکارڈز درآمد ہو گئے۔", importError: "درآمد ناکام: {error}",
    deleteConfirm: "یہ ریکارڈ مستقل حذف کریں؟", deleteError: "ریکارڈ حذف نہیں ہو سکا: {error}",
    storageReadError: "مقامی ریکارڈ نہیں پڑھ سکے: {error}", recordSaveError: "ریکارڈ محفوظ نہیں ہو سکا۔",
    emptyBackupError: "JSON بیک اپ درست نہیں؛ records فہرست اور record IDs درکار ہیں۔",
    projectDashboard: "روزانہ HSE سرگرمیوں کا خلاصہ اور ریکارڈ مینجمنٹ۔",
    moduleSubtitle: "اس ماڈیول کے ریکارڈز، تلاش اور مینجمنٹ۔",
    titleDashboard: "HSE ڈیش بورڈ", titleRecords: "HSE ریکارڈز", savedRecord: "ریکارڈ محفوظ ہو گیا",
    jsonBackupFile: "BHPP-HSE-Backup", csvFile: "BHPP-HSE-Records", reportDate: "تاریخ",
    moduleDetail: "ماڈیول کی تفصیلات", checklist: "چیک لسٹ", imageCount: "تصاویر کی تعداد", createdAt: "تخلیق کی تاریخ", updatedAt: "اپڈیٹ کی تاریخ",
    imageTooLarge: "{name}: تصویر 8 MB سے بڑی ہے۔", imageReadError: "تصویر نہیں پڑھی جا سکی: {name}",
    imageFormatError: "تصویر کا format درست نہیں: {name}"
  },
  zh: {
    liveProject: "项目 HSE · 巴拉科特", welcomeTitle: "Safety Starts with Us",
    welcomeSubtitle: "清晰掌握现场安全：检查、许可、事故和整改措施，一站管理。",
    welcomeNote: "Protecting People. Building Safety.", welcomeVersion: "健康 · 安全 · 环境",
    quickAccess: "快捷入口", quickActions: "您要记录什么？", quickHint: "选择常用 HSE 任务",
    quickIncident: "报告事故", quickIncidentNote: "事故 · 未遂事件 · 不安全状态",
    quickInspection: "开始检查", quickInspectionNote: "现场 · 设备 · 合规",
    quickObservation: "报告安全观察", quickObservationNote: "良好做法 · 不安全行为 · 不安全状态",
    quickPermit: "创建作业许可", quickPermitNote: "动火 · 受限空间 · LOTO",
    quickTraining: "记录班前会", quickTrainingNote: "班前会 · 入场教育 · 能力",
    dashboard: "仪表盘", modules: "HSE 模块", localStorage: "设备存储", deviceOnly: "保存在此设备",
    language: "语言", projectTitle: "巴拉科特水电项目 · CGGC", newRecord: "新建记录", jsonBackup: "JSON 备份",
    importJson: "导入 JSON", csvExport: "导出 CSV", riskOverview: "风险概览", riskBreakdown: "按风险等级统计记录",
    moduleActivity: "模块动态", modulesByRecords: "记录数量最多的模块", records: "HSE 记录",
    searchRecords: "搜索记录...", allModules: "所有模块", allStatus: "所有状态", recordActivity: "记录 / 活动",
    module: "模块", location: "地点", risk: "风险", status: "状态", date: "日期", actions: "操作",
    noRecords: "暂无记录", emptyRecordsHelp: "添加 HSE 记录，或调整搜索条件和筛选器。",
    createFirstRecord: "创建第一条记录", footerNote: "BHPP HSE v26.0.2 · 支持离线 · 数据保存在此浏览器，不会自动同步到其他设备。",
    recordEyebrow: "BHPP · HSE 记录", newRecordTitle: "新建 HSE 记录", editRecordTitle: "编辑 HSE 记录",
    hseModule: "HSE 模块", category: "类别", activity: "活动", riskLevel: "风险等级", time: "时间",
    reporter: "报告人", description: "描述", correctiveAction: "纠正 / 关闭措施", attachments: "图片 / 附件",
    imageHelp: "图片压缩后保存在此浏览器中。每张图片必须小于 8 MB。",
    inspectionChecklist: "检查清单", checklistHelp: "每个不合格项都会创建单独的 Unsafe Condition 跟进记录。",
    cancel: "取消", saveRecord: "保存记录", recordDetails: "记录详情", delete: "删除", edit: "编辑", close: "关闭",
    activityPlaceholder: "例如：每日现场检查", locationPlaceholder: "例如：隧道、厂房",
    namePlaceholder: "姓名", descriptionPlaceholder: "描述观察到的情况、工作或问题",
    actionPlaceholder: "采取的措施、负责人或关闭说明", notChecked: "未检查", pass: "通过",
    fail: "不通过", notApplicable: "不适用", image: "图片", viewRecord: "查看详情",
    statsTotal: "HSE 记录总数", statsLocal: "保存在此浏览器", statsOpen: "未结工作", statsAttention: "需要关注或采取措施",
    statsClosed: "已关闭 / 已完成", statsDone: "已完成或关闭", statsHigh: "高 / 严重风险", statsHighNote: "高风险和严重风险记录",
    noActivity: "暂无模块动态。请添加新记录。", recordsShown: "显示 {count} 条记录",
    importConfirm: "找到 {count} 条记录。是否与当前记录合并？",
    importSuccess: "已导入 {count} 条记录。", importError: "导入失败：{error}",
    deleteConfirm: "确定永久删除此记录吗？", deleteError: "无法删除记录：{error}",
    storageReadError: "无法读取本地记录：{error}", recordSaveError: "无法保存记录。",
    emptyBackupError: "JSON 备份格式无效；需要包含记录 ID 的 records 数组。",
    projectDashboard: "每日 HSE 活动摘要和记录管理。",
    moduleSubtitle: "此模块的记录、搜索和管理。",
    titleDashboard: "HSE 仪表盘", titleRecords: "HSE 记录", savedRecord: "记录已保存",
    jsonBackupFile: "BHPP-HSE-Backup", csvFile: "BHPP-HSE-Records", reportDate: "日期",
    moduleDetail: "模块详情", checklist: "检查清单", imageCount: "图片数量", createdAt: "创建时间", updatedAt: "更新时间",
    imageTooLarge: "{name}：图片必须小于 8 MB。", imageReadError: "无法读取图片：{name}",
    imageFormatError: "不支持的图片格式：{name}"
  }
};

const MODULE_NAMES = {
  ur: [
    "پراجیکٹ مینجمنٹ اور کنٹرولز", "HSE مینجمنٹ سسٹم", "خطرات کا جائزہ اور کام کی منصوبہ بندی",
    "پرمٹ ٹو ورک اور آئسولیشن مینجمنٹ", "تربیت اور قابلیت", "معائنہ اور آڈٹ",
    "حادثات، Near Miss اور طبی انتظام", "سول، ڈیم اور ٹنل سیفٹی",
    "مکینیکل، برقی اور کمیشننگ سیفٹی", "پلانٹ، لفٹنگ، ٹرانسپورٹ اور ویئر ہاؤس",
    "ہنگامی صورتحال، آگ، ریسکیو اور کاروباری تسلسل", "پیشہ ورانہ صحت، فلاح و بہبود اور ماحول",
    "HSE دستاویزات اور ریکارڈ", "HSE رپورٹنگ اور KPI"
  ],
  zh: [
    "项目管理与控制", "HSE 管理体系", "风险评估与工作计划", "作业许可与隔离管理",
    "培训与能力", "检查与审核", "事故、未遂事件与医疗管理", "土建、大坝与隧道安全",
    "机械、电气与调试安全", "厂区、起重、运输与仓库", "应急、消防、救援与业务连续性",
    "职业健康、福利与环境", "HSE 文件与记录", "HSE 报告与 KPI"
  ]
};

const TECH_TERMS = {
  ur: {
    "HSE": "HSE", "plan": "منصوبہ", "objectives": "مقاصد", "targets": "اہداف", "organization": "تنظیم",
    "responsibilities": "ذمہ داریاں", "contractor": "کنٹریکٹر", "coordination": "رابطہ کاری", "client": "کلائنٹ",
    "meeting": "اجلاس", "management": "مینجمنٹ", "review": "جائزہ", "daily": "روزانہ", "site": "سائٹ",
    "walkdown": "واک ڈاؤن", "committee": "کمیٹی", "worker": "ورکر", "participation": "شمولیت",
    "safety": "سیفٹی", "communication": "رابطہ", "corrective": "اصلاحی", "action": "اقدام",
    "implementation": "نفاذ", "risk": "خطرہ", "assessment": "جائزہ", "work": "کام", "planning": "منصوبہ بندی",
    "hazard": "خطرہ", "identification": "شناخت", "method": "طریقہ", "statement": "بیان", "residual": "باقی ماندہ",
    "permit": "اجازت نامہ", "isolation": "آئسولیشن", "control": "کنٹرول", "hot": "گرم", "confined": "محدود",
    "space": "جگہ", "height": "بلندی", "excavation": "کھدائی", "electrical": "برقی", "mechanical": "مکینیکل",
    "lifting": "لفٹنگ", "training": "تربیت", "competency": "قابلیت", "awareness": "آگاہی", "induction": "انڈکشن",
    "task": "کام", "specific": "مخصوص", "operator": "آپریٹر", "rigger": "رگر", "emergency": "ہنگامی",
    "refresher": "ریفریشر", "inspection": "معائنہ", "tools": "اوزار", "scaffold": "سکیفولڈ",
    "plant": "پلانٹ", "internal": "اندرونی", "audit": "آڈٹ", "compliance": "تعمیل", "assurance": "یقین دہانی",
    "incident": "حادثہ", "near": "قریب", "miss": "حادثہ", "medical": "طبی", "observation": "مشاہدہ",
    "unsafe": "غیر محفوظ", "act": "عمل", "condition": "حالت", "first": "ابتدائی", "aid": "امدادی",
    "case": "کیس", "treatment": "علاج", "lost": "ضائع", "time": "وقت", "injury": "چوٹ",
    "property": "املاک", "damage": "نقصان", "root": "بنیادی", "cause": "وجہ", "civil": "سول",
    "dam": "ڈیم", "construction": "تعمیر", "trenching": "ٹرینچنگ", "rock": "چٹان", "bolting": "بولٹنگ",
    "formwork": "فارم ورک", "rebar": "ریبار", "concrete": "کنکریٹ", "pouring": "ڈالنا", "drainage": "نکاسی",
    "river": "دریا", "diversion": "موڑ", "installation": "تنصیب", "maintenance": "مینٹیننس",
    "turbine": "ٹربائن", "generator": "جنریٹر", "penstock": "پین اسٹاک", "welding": "ویلڈنگ",
    "fabrication": "فیبریکیشن", "rotating": "گھومنے والا", "equipment": "آلات", "pressure": "دباؤ",
    "systems": "سسٹمز", "machinery": "مشینری", "crusher": "کرشر", "conveyor": "کنویئر", "loader": "لوڈر",
    "dumper": "ڈمپر", "guards": "گارڈز", "preventive": "احتیاطی", "defect": "خرابی", "tagging": "ٹیگنگ",
    "fire": "آگ", "rescue": "ریسکیو", "business": "کاروبار", "continuity": "تسلسل", "preparedness": "تیاری",
    "prevention": "روک تھام", "tunnel": "ٹنل", "first": "ابتدائی", "evacuation": "انخلا", "drill": "مشق",
    "occupational": "پیشہ ورانہ", "health": "صحت", "industrial": "صنعتی", "hygiene": "حفظانِ صحت",
    "dust": "گرد", "silica": "سلیکا", "noise": "شور", "vibration": "ارتعاش", "heat": "گرمی", "cold": "سردی",
    "stress": "دباؤ", "fatigue": "تھکن", "respiratory": "تنفسی", "protection": "تحفظ", "fitness": "فٹنس",
    "monitoring": "نگرانی", "documentation": "دستاویزات", "document": "دستاویز", "register": "رجسٹر",
    "procedures": "طریقہ کار", "revision": "نظرثانی", "approvals": "منظوریاں", "certificates": "سرٹیفکیٹس",
    "records": "ریکارڈز", "archive": "آرکائیو", "reporting": "رپورٹنگ", "kpi": "KPI", "performance": "کارکردگی",
    "analysis": "تجزیہ", "weekly": "ہفتہ وار", "statistics": "اعداد و شمار", "monthly": "ماہانہ", "man-hours": "مین آورز",
    "summary": "خلاصہ", "underground": "زیرِ زمین", "face": "فیس", "ground": "زمین", "support": "سپورٹ",
    "ventilation": "ہوا کی آمدورفت", "gas": "گیس", "access": "رسائی", "water": "پانی", "ingress": "داخلہ",
    "pumping": "پمپنگ", "power": "پاور", "temporary": "عارضی", "distribution": "تقسیم", "board": "بورڈ",
    "cable": "کیبل", "hv": "HV", "lv": "LV", "test": "ٹیسٹ", "dead": "بند", "rdc": "RCD",
    "commissioning": "کمیشننگ", "testing": "ٹیسٹنگ", "pre-commissioning": "پری کمیشننگ", "calibration": "کیلیبریشن",
    "functional": "فنکشنل", "energization": "انرجائزیشن", "synchronization": "سنکرونائزیشن", "handover": "حوالگی",
    "rigging": "رگنگ", "material": "مواد", "handling": "ہینڈلنگ", "crane": "کرین", "hoist": "ہوسٹ",
    "gear": "گیئر", "certification": "سرٹیفکیشن", "load": "لوڈ", "verification": "تصدیق", "zone": "زون",
    "warehouse": "ویئر ہاؤس", "stores": "اسٹورز", "receiving": "وصولی", "storage": "ذخیرہ", "racking": "ریکنگ",
    "chemical": "کیمیکل", "sds": "SDS", "spill": "رساؤ", "containment": "روک تھام", "forklift": "فورک لفٹ",
    "erection": "تنصیب", "tag": "ٹیگ", "platforms": "پلیٹ فارمز", "fall": "گرنے", "ladders": "سیڑھیاں",
    "dropped": "گرنے والی", "object": "چیز", "traffic": "ٹریفک", "transport": "ٹرانسپورٹ", "road": "سڑک",
    "vehicle": "گاڑی", "driver": "ڈرائیور", "authorization": "اجازت", "haul": "ہال", "roads": "سڑکیں",
    "pedestrian": "پیدل", "segregation": "علیحدگی", "banksman": "بینکسمین", "reversing": "ریورسنگ",
    "journey": "سفر", "welfare": "فلاح و بہبود", "camp": "کیمپ", "facilities": "سہولیات",
    "drinking": "پینے کا", "toilets": "بیت الخلا", "rest": "آرام", "shelter": "پناہ گاہ", "canteen": "کینٹین",
    "food": "خوراک", "accommodation": "رہائش", "seasonal": "موسمی", "complaint": "شکایت",
    "environmental": "ماحولیاتی", "sustainability": "پائیداری", "waste": "فضلہ", "protection": "تحفظ",
    "erosion": "کٹاؤ", "environment": "ماحول", "management": "مینجمنٹ", "review": "جائزہ",
    "draft": "مسودہ", "under": "زیرِ", "approved": "منظور شدہ", "in": "میں", "progress": "جاری",
    "completed": "مکمل", "closed": "بند", "open": "کھلا", "assigned": "مقرر", "pending": "زیرِ التوا",
    "verified": "تصدیق شدہ", "planned": "منصوبہ بند", "scheduled": "شیڈول شدہ", "reported": "رپورٹ شدہ",
    "issued": "جاری", "active": "فعال", "suspended": "معطل", "expired": "میعاد ختم", "passed": "کامیاب",
    "failed": "ناکام", "requested": "درخواست شدہ", "isolated": "آئسولیٹ", "safe": "محفوظ", "restricted": "محدود",
    "use": "استعمال", "found": "ملی", "rectification": "درستگی", "reopened": "دوبارہ کھولا گیا",
    "reviewed": "جائزہ مکمل", "archived": "آرکائیو شدہ", "reopened": "دوبارہ کھولا گیا",
    "planned": "منصوبہ بند", "scheduled": "شیڈول شدہ"
  },
  zh: {
    "HSE": "HSE", "plan": "计划", "objectives": "目标", "targets": "指标", "organization": "组织",
    "responsibilities": "职责", "contractor": "承包商", "coordination": "协调", "client": "业主",
    "meeting": "会议", "management": "管理", "review": "评审", "daily": "每日", "site": "现场",
    "walkdown": "巡查", "committee": "委员会", "worker": "工人", "participation": "参与",
    "safety": "安全", "communication": "沟通", "corrective": "纠正", "action": "措施",
    "implementation": "实施", "risk": "风险", "assessment": "评估", "work": "作业", "planning": "计划",
    "hazard": "危害", "identification": "识别", "method": "方法", "statement": "说明", "residual": "剩余",
    "permit": "许可", "isolation": "隔离", "control": "控制", "hot": "动火", "confined": "受限",
    "space": "空间", "height": "高处", "excavation": "开挖", "electrical": "电气", "mechanical": "机械",
    "lifting": "起重", "training": "培训", "competency": "能力", "awareness": "意识", "induction": "入场教育",
    "task": "作业", "specific": "专项", "operator": "操作员", "rigger": "司索工", "emergency": "应急",
    "refresher": "复训", "inspection": "检查", "tools": "工具", "scaffold": "脚手架",
    "plant": "厂区", "internal": "内部", "audit": "审核", "compliance": "合规", "assurance": "保障",
    "incident": "事故", "near": "未遂", "miss": "事件", "medical": "医疗", "observation": "观察",
    "unsafe": "不安全", "act": "行为", "condition": "状态", "first": "急救", "aid": "救助",
    "case": "案例", "treatment": "治疗", "lost": "损失", "time": "工时", "injury": "伤害",
    "property": "财产", "damage": "损坏", "root": "根本", "cause": "原因", "civil": "土建",
    "dam": "大坝", "construction": "施工", "trenching": "沟槽开挖", "rock": "岩石", "bolting": "锚杆",
    "formwork": "模板", "rebar": "钢筋", "concrete": "混凝土", "pouring": "浇筑", "drainage": "排水",
    "river": "河流", "diversion": "导流", "installation": "安装", "maintenance": "维护",
    "turbine": "水轮机", "generator": "发电机", "penstock": "压力钢管", "welding": "焊接",
    "fabrication": "加工", "rotating": "旋转", "equipment": "设备", "pressure": "压力",
    "systems": "系统", "machinery": "机械", "crusher": "破碎机", "conveyor": "输送机", "loader": "装载机",
    "dumper": "自卸车", "guards": "防护罩", "preventive": "预防性", "defect": "缺陷", "tagging": "挂牌",
    "fire": "消防", "rescue": "救援", "business": "业务", "continuity": "连续性", "preparedness": "准备",
    "prevention": "预防", "tunnel": "隧道", "evacuation": "疏散", "drill": "演练",
    "occupational": "职业", "health": "健康", "industrial": "工业", "hygiene": "卫生",
    "dust": "粉尘", "silica": "二氧化硅", "noise": "噪声", "vibration": "振动", "heat": "高温", "cold": "低温",
    "stress": "压力", "fatigue": "疲劳", "respiratory": "呼吸", "protection": "防护", "fitness": "健康状况",
    "monitoring": "监测", "documentation": "文件", "document": "文件", "register": "台账",
    "procedures": "程序", "revision": "修订", "approvals": "审批", "certificates": "证书",
    "records": "记录", "archive": "归档", "reporting": "报告", "kpi": "KPI", "performance": "绩效",
    "analysis": "分析", "weekly": "每周", "statistics": "统计", "monthly": "每月", "man-hours": "工时",
    "summary": "汇总", "underground": "地下", "face": "掌子面", "ground": "围岩", "support": "支护",
    "ventilation": "通风", "gas": "气体", "access": "通道", "water": "水", "ingress": "渗入",
    "pumping": "排水", "power": "电力", "temporary": "临时", "distribution": "配电", "board": "柜",
    "cable": "电缆", "hv": "高压", "lv": "低压", "test": "测试", "dead": "无电",
    "commissioning": "调试", "testing": "测试", "pre-commissioning": "预调试", "calibration": "校准",
    "functional": "功能", "energization": "送电", "synchronization": "同期", "handover": "移交",
    "rigging": "索具", "material": "物料", "handling": "搬运", "crane": "起重机", "hoist": "葫芦",
    "gear": "吊具", "certification": "认证", "load": "载荷", "verification": "核验", "zone": "区域",
    "warehouse": "仓库", "stores": "库房", "receiving": "接收", "storage": "存储", "racking": "货架",
    "chemical": "化学品", "sds": "SDS", "spill": "泄漏", "containment": "围堰", "forklift": "叉车",
    "erection": "搭设", "tag": "挂牌", "platforms": "平台", "fall": "坠落", "ladders": "梯子",
    "dropped": "坠落", "object": "物体", "traffic": "交通", "transport": "运输", "road": "道路",
    "vehicle": "车辆", "driver": "驾驶员", "authorization": "授权", "haul": "运输", "roads": "道路",
    "pedestrian": "行人", "segregation": "隔离", "banksman": "指挥员", "reversing": "倒车",
    "journey": "行程", "welfare": "福利", "camp": "营地", "facilities": "设施",
    "drinking": "饮用", "toilets": "卫生间", "rest": "休息", "shelter": "休息棚", "canteen": "食堂",
    "food": "食品", "accommodation": "住宿", "seasonal": "季节性", "complaint": "投诉",
    "environmental": "环境", "sustainability": "可持续发展", "waste": "废弃物", "erosion": "侵蚀",
    "environment": "环境", "draft": "草案", "under": "待", "approved": "已批准", "in": "进行中",
    "progress": "进行中", "completed": "已完成", "closed": "已关闭", "open": "未关闭", "assigned": "已分配",
    "pending": "待处理", "verified": "已验证", "planned": "已计划", "scheduled": "已安排",
    "reported": "已报告", "issued": "已签发", "active": "进行中", "suspended": "已暂停",
    "expired": "已过期", "passed": "通过", "failed": "未通过", "requested": "已申请",
    "isolated": "已隔离", "safe": "安全", "restricted": "受限", "use": "使用", "found": "发现",
    "rectification": "整改", "reopened": "重新打开", "reviewed": "已评审", "archived": "已归档"
  }
};

const FIELD_LABELS = {
  "Meeting / Plan Reference": ["اجلاس / منصوبہ حوالہ", "会议 / 计划编号"],
  "Participants / Responsible Team": ["شرکاء / ذمہ دار ٹیم", "参与者 / 责任团队"],
  "Hazard / Task": ["خطرہ / کام", "危害 / 作业"],
  "Control Measures": ["کنٹرول اقدامات", "控制措施"],
  "Permit Number": ["Permit نمبر", "作业许可证编号"],
  "Valid Until": ["میعاد ختم ہونے کی تاریخ", "有效期至"],
  "Permit Holder / Issuer": ["Permit ہولڈر / جاری کنندہ", "许可证持有人 / 签发人"],
  "Training Topic": ["تربیت کا موضوع", "培训主题"], "Trainer": ["ٹرینر", "培训员"],
  "Attendee Count": ["شرکاء کی تعداد", "参加人数"], "Competency / Outcome": ["قابلیت / نتیجہ", "能力 / 结果"],
  "Checklist / Inspection Reference": ["چیک لسٹ / معائنہ حوالہ", "检查表 / 检查编号"],
  "Inspector": ["معائنہ کرنے والا", "检查员"], "Incident / Near Miss Reference": ["حادثہ / Near Miss حوالہ", "事故 / 未遂事件编号"],
  "Incident Type": ["حادثے کی قسم", "事故类型"], "Injury / Damage Details": ["چوٹ / نقصان کی تفصیل", "伤害 / 损坏详情"],
  "Root Cause / Immediate Cause": ["بنیادی / فوری وجہ", "根本原因 / 直接原因"],
  "Emergency Scenario": ["ہنگامی منظرنامہ", "应急场景"], "Response Team / Drill Participants": ["رسپانس ٹیم / مشق کے شرکاء", "应急团队 / 演练人员"],
  "Exposure / Health Concern": ["نمائش / صحت کا مسئلہ", "暴露 / 健康问题"], "Reading / Measurement": ["ریڈنگ / پیمائش", "读数 / 测量值"],
  "Document Number": ["دستاویز نمبر", "文件编号"], "Revision": ["نظرثانی", "修订版本"], "Approval / Owner": ["منظوری / مالک", "审批 / 负责人"],
  "Reporting Period": ["رپورٹنگ مدت", "报告周期"], "Man-hours": ["مین آورز", "工时"], "KPI / Performance Notes": ["KPI / کارکردگی نوٹس", "KPI / 绩效备注"],
  "Gas / Ventilation Reading": ["گیس / وینٹیلیشن ریڈنگ", "气体 / 通风读数"], "Ground / Water Condition": ["زمین / پانی کی حالت", "围岩 / 水情"],
  "Equipment / Panel ID": ["آلات / پینل ID", "设备 / 配电柜编号"], "Isolation Point / Lock No.": ["آئسولیشن پوائنٹ / لاک نمبر", "隔离点 / 锁号"],
  "Test for Dead / Test Result": ["Test for Dead / نتیجہ", "验电 / 测试结果"], "Voltage / System": ["وولٹیج / سسٹم", "电压 / 系统"],
  "Test / Equipment Reference": ["ٹیسٹ / آلات حوالہ", "测试 / 设备编号"], "Test Result / Reading": ["ٹیسٹ نتیجہ / ریڈنگ", "测试结果 / 读数"],
  "Witness / Approver": ["گواہ / منظوری دینے والا", "见证人 / 批准人"], "Load / Weight": ["لوڈ / وزن", "载荷 / 重量"],
  "Crane / Lifting Gear ID": ["کرین / لفٹنگ گیئر ID", "起重机 / 吊具编号"], "Rigger / Banksman": ["رگر / بینکسمین", "司索工 / 指挥员"],
  "Material / Chemical": ["مواد / کیمیکل", "物料 / 化学品"], "SDS / Store Reference": ["SDS / اسٹور حوالہ", "SDS / 库房编号"],
  "Scaffold / Work Area ID": ["سکیفولڈ / ورک ایریا ID", "脚手架 / 作业区编号"], "Scaffold Tag Status": ["سکیفولڈ ٹیگ Status", "脚手架挂牌状态"],
  "Working Height": ["کام کی بلندی", "作业高度"], "Vehicle / Driver ID": ["گاڑی / ڈرائیور ID", "车辆 / 驾驶员编号"],
  "Route / Journey": ["روٹ / سفر", "路线 / 行程"], "Facility / Area": ["سہولت / علاقہ", "设施 / 区域"],
  "Complaint / Follow-up Reference": ["شکایت / Follow-up حوالہ", "投诉 / 跟进编号"],
  "Environmental Aspect / Impact": ["ماحولیاتی پہلو / اثر", "环境因素 / 影响"], "Reading / Quantity": ["ریڈنگ / مقدار", "读数 / 数量"]
};

const TERM_PHRASES = {
  ur: {
    "Lost Time Injury (LTI)": "کام سے محرومی والی چوٹ (LTI)", "Near Miss": "بال بال بچنے کا واقعہ",
    "Test for Dead": "برقی عدم موجودگی کی تصدیق", "Work at Height": "بلندی پر کام",
    "Permit to Work": "کام کا اجازت نامہ", "Good Observation": "اچھا حفاظتی مشاہدہ", "Bad Observation": "خراب حفاظتی مشاہدہ", "Daily HSE Logbook": "روزانہ HSE لاگ بک",
    "Unsafe Condition": "غیر محفوظ حالت", "Unsafe Act": "غیر محفوظ عمل", "HSE Induction": "HSE تعارفی تربیت",
    "Root Cause Analysis": "بنیادی وجہ کا تجزیہ", "Distribution Board Inspection": "ڈسٹری بیوشن بورڈ کا معائنہ",
    "Low": "کم", "Medium": "درمیانہ", "High": "زیادہ", "Critical": "انتہائی اہم",
    "Draft": "مسودہ", "Under Review": "جائزے کے تحت", "Approved": "منظور شدہ", "In Progress": "جاری",
    "Completed": "مکمل", "Closed": "بند", "Open": "کھلا", "Assigned": "مقرر", "Pending Verification": "تصدیق زیرِ التوا",
    "Verified": "تصدیق شدہ", "Planned": "منصوبہ بند", "Scheduled": "شیڈول شدہ", "Reported": "رپورٹ شدہ",
    "Under Investigation": "تحقیقات جاری", "Actions Open": "اقدامات کھلے", "Pending Review": "جائزہ زیرِ التوا",
    "Reopened": "دوبارہ کھولا گیا", "Pending Authorization": "منظوری زیرِ التوا", "Issued": "جاری شدہ",
    "Active": "فعال", "Suspended": "معطل", "Expired": "میعاد ختم", "Findings Raised": "مشاہدات درج",
    "Corrective Action": "اصلاحی اقدام", "Inspection in Progress": "معائنہ جاری", "Competency Verified": "قابلیت کی تصدیق",
    "Isolation Requested": "آئسولیشن کی درخواست", "Isolated / LOTO Applied": "آئسولیٹ / LOTO لاگو",
    "Test for Dead Verified": "برقی عدم موجودگی کی تصدیق", "Work in Progress": "کام جاری",
    "Tagged / Safe for Use": "ٹیگ شدہ / استعمال کے لیے محفوظ", "Restricted Use": "محدود استعمال",
    "Defect Found": "خرابی ملی", "Under Rectification": "درستگی جاری"
  },
  zh: {
    "Lost Time Injury (LTI)": "损失工时伤害 (LTI)", "Near Miss": "未遂事件", "Test for Dead": "验电",
    "Work at Height": "高处作业", "Permit to Work": "作业许可", "Good Observation": "良好安全观察", "Bad Observation": "不安全观察", "Daily HSE Logbook": "每日HSE日志",
    "Unsafe Condition": "不安全状态", "Unsafe Act": "不安全行为", "HSE Induction": "HSE 入场教育",
    "Root Cause Analysis": "根本原因分析", "Distribution Board Inspection": "配电箱检查",
    "Low": "低", "Medium": "中", "High": "高", "Critical": "严重",
    "Draft": "草案", "Under Review": "审核中", "Approved": "已批准", "In Progress": "进行中",
    "Completed": "已完成", "Closed": "已关闭", "Open": "未关闭", "Assigned": "已分配",
    "Pending Verification": "待验证", "Verified": "已验证", "Planned": "已计划", "Scheduled": "已安排",
    "Reported": "已报告", "Under Investigation": "调查中", "Actions Open": "措施未关闭",
    "Pending Review": "待审核", "Reopened": "已重新打开", "Pending Authorization": "待授权",
    "Issued": "已签发", "Active": "进行中", "Suspended": "已暂停", "Expired": "已过期",
    "Findings Raised": "已发现问题", "Corrective Action": "纠正措施", "Inspection in Progress": "检查中",
    "Competency Verified": "能力已验证", "Isolation Requested": "已申请隔离", "Isolated / LOTO Applied": "已隔离 / 已上锁挂牌",
    "Test for Dead Verified": "验电已确认", "Work in Progress": "作业中", "Tagged / Safe for Use": "已挂牌 / 可安全使用",
    "Restricted Use": "限制使用", "Defect Found": "发现缺陷", "Under Rectification": "整改中"
  }
};

let currentLanguage = ["en", "ur", "zh"].includes(localStorage.getItem("bhpp-hse-language")) ? localStorage.getItem("bhpp-hse-language") : "ur";
const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
let records = [];
let currentRecordId = null;
let selectedRecordId = null;
let activeModule = "";
let renderedFormModule = "";
let db = null;
let storageMode = "IndexedDB";
let supabaseClient = null;
let cloudUser = null;
let cloudProfile = null;
let announcements = [];

function pkDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (type) => parts.find((entry) => entry.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function storageScope() {
  return cloudUser?.id ? `user:${cloudUser.id}` : "device";
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB is unavailable"));
    const request = indexedDB.open("bhpp-hse-v24", 2);
    request.onupgradeneeded = (event) => {
      const database = request.result;
      const transaction = request.transaction;
      let legacyStore = null;
      if (event.oldVersion < 1 && !database.objectStoreNames.contains("records")) {
        legacyStore = database.createObjectStore("records", { keyPath: "id" });
      } else if (database.objectStoreNames.contains("records")) {
        legacyStore = transaction.objectStore("records");
      }
      const scopedStore = database.objectStoreNames.contains("accountRecords")
        ? transaction.objectStore("accountRecords")
        : database.createObjectStore("accountRecords", { keyPath: ["scope", "id"] });
      if (legacyStore) {
        const cursorRequest = legacyStore.openCursor();
        cursorRequest.onsuccess = () => {
          const cursor = cursorRequest.result;
          if (!cursor) return;
          const record = cursor.value;
          const scope = record.createdBy ? `user:${record.createdBy}` : "unassigned";
          scopedStore.put({ ...record, scope });
          cursor.continue();
        };
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open IndexedDB"));
  });
}

function dbTransaction(mode, callback) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("accountRecords", mode);
    const store = transaction.objectStore("accountRecords");
    const request = callback(store);
    let result;
    if (request) {
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => reject(request.error || new Error("Database request failed"));
    }
    transaction.oncomplete = () => resolve(result);
    transaction.onerror = () => reject(transaction.error || new Error("Database transaction failed"));
    transaction.onabort = () => reject(transaction.error || new Error("Database transaction was aborted"));
  });
}

async function loadRecords() {
  const scope = storageScope();
  if (db) {
    const all = (await dbTransaction("readonly", (store) => store.getAll())) || [];
    return all.filter((record) => record.scope === scope).map(({ scope: _scope, ...record }) => record);
  }
  try {
    const scopedKey = `bhpp-hse-records:${scope}`;
    const scoped = localStorage.getItem(scopedKey);
    if (scoped !== null) return JSON.parse(scoped);
    // One-time safe migration from the old shared localStorage key.
    const legacy = JSON.parse(localStorage.getItem("bhpp-hse-records") || "[]");
    const groups = new Map();
    for (const record of legacy) {
      const ownerScope = record.createdBy ? `user:${record.createdBy}` : "unassigned";
      groups.set(ownerScope, [...(groups.get(ownerScope) || []), record]);
    }
    for (const [ownerScope, items] of groups) localStorage.setItem(`bhpp-hse-records:${ownerScope}`, JSON.stringify(items));
    return JSON.parse(localStorage.getItem(scopedKey) || "[]");
  } catch (error) {
    throw new Error(`Local storage could not be read: ${error.message}`);
  }
}

async function persistRecord(record) {
  const scope = storageScope();
  if (db) {
    await dbTransaction("readwrite", (store) => store.put({ ...record, scope }));
    return;
  }
  const key = `bhpp-hse-records:${scope}`;
  const updated = records.filter((item) => item.id !== record.id);
  updated.push(record);
  localStorage.setItem(key, JSON.stringify(updated));
}

async function persistAll(nextRecords) {
  const scope = storageScope();
  if (db) {
    await new Promise((resolve, reject) => {
      const transaction = db.transaction("accountRecords", "readwrite");
      const store = transaction.objectStore("accountRecords");
      const cursorRequest = store.openCursor();
      cursorRequest.onsuccess = () => {
        const cursor = cursorRequest.result;
        if (!cursor) {
          nextRecords.forEach((record) => store.put({ ...record, scope }));
          return;
        }
        if (cursor.value.scope === scope) cursor.delete();
        cursor.continue();
      };
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Could not save records"));
      transaction.onabort = () => reject(transaction.error || new Error("Save was aborted"));
    });
    return;
  }
  localStorage.setItem(`bhpp-hse-records:${scope}`, JSON.stringify(nextRecords));
}

async function deletePersisted(id) {
  const scope = storageScope();
  if (db) await dbTransaction("readwrite", (store) => store.delete([scope, id]));
  else localStorage.setItem(`bhpp-hse-records:${scope}`, JSON.stringify(records.filter((record) => record.id !== id)));
}

function readCloudConfig() {
  try { return JSON.parse(localStorage.getItem("bhpp-hse-cloud-config") || "null"); }
  catch (error) { return null; }
}

function saveCloudConfig(config) {
  localStorage.setItem("bhpp-hse-cloud-config", JSON.stringify(config));
}

function initCloudClient() {
  const config = readCloudConfig();
  if (!config?.url || !config?.key) return false;
  if (!window.supabase?.createClient) return false;
  supabaseClient = window.supabase.createClient(config.url, config.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  return true;
}

function setCloudStatus(mode, label) {
  const dot = $("#cloudDot");
  const labelNode = $("#cloudLabel");
  if (dot) dot.className = `cloud-dot ${mode === "online" ? "online" : mode === "pending" ? "pending" : ""}`;
  if (labelNode) labelNode.textContent = label;
}

function showCloudPanel(panel) {
  $("#cloudSetupPanel").hidden = panel !== "setup";
  $("#cloudLoginForm").hidden = panel !== "login";
  $("#cloudAccountPanel").hidden = panel !== "account";
}

async function refreshCloudSession() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    setCloudStatus("pending", "Error");
    return;
  }
  cloudUser = data?.session?.user || null;
  if (cloudUser) {
    setCloudStatus("online", "Cloud");
    await loadCloudProfile();
    showCloudPanel("account");
  } else {
    setCloudStatus("pending", "Login");
    showCloudPanel("login");
  }
}

async function loadCloudProfile() {
  if (!supabaseClient || !cloudUser) return;
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("role,full_name,phone,avatar_url,approval_status,assigned_site_ids")
    .eq("id", cloudUser.id)
    .maybeSingle();
  cloudProfile = error ? null : data;
  $("#cloudAccountEmail").textContent = cloudUser.email || cloudUser.id;
  $("#cloudAccountRole").textContent = cloudProfile?.role
    ? `${cloudProfile.role}${cloudProfile.full_name ? ` · ${cloudProfile.full_name}` : ""}`
    : "Authenticated user";
  $("#cloudSyncCount").textContent = String(records.length);
  if (!error) updateCloudSyncCount();
  await loadAdminUsers();
  await loadAnnouncements();
}

function normalizeContactPhone(value) {
  let digits = String(value || "").replace(/[^0-9]/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
  return digits;
}
function appendContactActions(container, phoneValue, message) {
  const phone = normalizeContactPhone(phoneValue);
  const actions = document.createElement("div"); actions.className = "contact-actions";
  if (!phone || phone.length < 10) { const note = document.createElement("small"); note.textContent = "Valid phone number required for WhatsApp / SMS"; actions.append(note); container.append(actions); return; }
  const wa = document.createElement("a"); wa.className = "button button-outline"; wa.textContent = "WhatsApp"; wa.target = "_blank"; wa.rel = "noopener noreferrer"; wa.href = `https://wa.me/${phone}?text=${encodeURIComponent(message || "BHPP-CGGC HSE")}`;
  const sms = document.createElement("a"); sms.className = "button button-outline"; sms.textContent = "SMS"; sms.href = `sms:+${phone}?body=${encodeURIComponent(message || "BHPP-CGGC HSE")}`;
  const call = document.createElement("a"); call.className = "button button-outline"; call.textContent = "Call"; call.href = `tel:+${phone}`;
  actions.append(wa, sms, call);
  const share = document.createElement("button"); share.type = "button"; share.className = "button button-outline"; share.textContent = "Share contact";
  share.addEventListener("click", async () => {
    const payload = { title: "BHPP-CGGC HSE Contact", text: `${message || "BHPP-CGGC HSE"}\n+${phone}`, url: `https://wa.me/${phone}` };
    try {
      if (navigator.share) await navigator.share(payload);
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(payload.text); alert("رابط اور نمبر کاپی ہوگیا۔ اب WhatsApp یا دوسری ایپ میں Paste کریں۔"); }
      else window.prompt("Copy contact", payload.text);
    } catch (error) { if (error.name !== "AbortError") window.prompt("Copy contact", payload.text); }
  });
  actions.append(share); container.append(actions);
}
function shareAnnouncement(item) {
  const message = `${item.title || "BHPP-CGGC HSE Announcement"}\n\n${item.body || ""}`;
  if (navigator.share) navigator.share({ title: item.title || "BHPP-CGGC HSE", text: message }).catch(() => {});
  else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(() => alert("پیغام کاپی ہو گیا ہے۔ اب WhatsApp یا دوسری ایپ میں Paste کریں۔")).catch(() => {});
}

async function loadAdminUsers() {
  const panel = $("#adminUsersPanel");
  if (!panel) return;
  const isRootAdmin = cloudProfile?.role === "admin" && cloudProfile?.approval_status === "approved";
  panel.hidden = !isRootAdmin;
  if (!isRootAdmin || !supabaseClient || !cloudUser) return;
  const list = $("#adminUsersList");
  const errorNode = $("#adminUsersError");
  errorNode.textContent = "";
  list.textContent = "Loading users...";
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("id,full_name,phone,avatar_url,role,approval_status,assigned_site_ids,created_at")
    .order("created_at", { ascending: true });
  if (error) {
    errorNode.textContent = `Users could not be loaded: ${error.message}`;
    list.textContent = "";
    return;
  }
  list.replaceChildren();
  for (const profile of data || []) {
    const row = document.createElement("div");
    row.className = "admin-user-row";
    const identity = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = profile.full_name || "Unnamed user";
    const id = document.createElement("small");
    id.textContent = profile.id;
    const phone = document.createElement("input");
    phone.type = "tel"; phone.placeholder = "+92... phone number";
    phone.setAttribute("aria-label", `Phone for ${profile.full_name || profile.id}`);
    phone.value = profile.phone || "";
    if (profile.avatar_url) {
      const avatar = document.createElement("img"); avatar.className = "admin-user-avatar"; avatar.src = profile.avatar_url; avatar.alt = `${profile.full_name || "User"} profile photo`; avatar.loading = "lazy"; identity.append(avatar);
    }
    identity.append(name, id, phone);
    const contact = document.createElement("div");
    appendContactActions(contact, profile.phone, `Assalam-o-Alaikum ${profile.full_name || "BHPP HSE User"}, BHPP-CGGC HSE Department se rabta.`);
    identity.append(contact);
    const select = document.createElement("select");
    select.setAttribute("aria-label", `Role for ${profile.full_name || profile.id}`);
    for (const [value, label] of [["reporter","Reporter / Pending"],["site_officer","Site Officer"],["office_user","Office User"],["hse_manager","HSE Manager"],["admin","Admin"]]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.selected = value === profile.role;
      select.append(option);
    }
    if (profile.id === cloudUser.id) select.disabled = true;
    const approval = document.createElement("select");
    approval.setAttribute("aria-label", `Approval for ${profile.full_name || profile.id}`);
    for (const [value, label] of [["pending","Pending"],["approved","Approved"],["rejected","Rejected"],["disabled","Disabled"]]) {
      const option = document.createElement("option"); option.value = value; option.textContent = label;
      option.selected = value === (profile.approval_status || "pending"); approval.append(option);
    }
    const sites = document.createElement("input");
    sites.type = "text"; sites.placeholder = "Site IDs, comma separated";
    sites.setAttribute("aria-label", `Assigned sites for ${profile.full_name || profile.id}`);
    sites.value = Array.isArray(profile.assigned_site_ids) ? profile.assigned_site_ids.join(", ") : "";
    sites.title = "dam-side, power-house, tunnel-underground, crusher-plant, switchyard, other-areas";
    const save = document.createElement("button");
    save.type = "button"; save.className = "button button-outline"; save.textContent = "Save user";
    save.disabled = select.disabled; approval.disabled = select.disabled; sites.disabled = select.disabled;
    save.addEventListener("click", async () => {
      save.disabled = true; errorNode.textContent = "";
      const allowedSites = new Set(["dam-side","power-house","tunnel-underground","crusher-plant","switchyard","other-areas"]);
      const assigned = [...new Set(sites.value.split(",").map(v => v.trim()).filter(Boolean))];
      if (assigned.some(site => !allowedSites.has(site))) {
        errorNode.textContent = "Invalid site ID. Use the site IDs shown in the field hint."; save.disabled = false; return;
      }
      const { error: updateError } = await supabaseClient.from("profiles").update({
        role: select.value, approval_status: approval.value, assigned_site_ids: assigned,
        phone: phone.value.trim() || null,
        updated_at: new Date().toISOString()
      }).eq("id", profile.id);
      if (updateError) errorNode.textContent = `User update failed: ${updateError.message}`;
      else { profile.role = select.value; profile.approval_status = approval.value; profile.assigned_site_ids = assigned; profile.phone = phone.value.trim() || null; save.textContent = "Saved"; }
      save.disabled = false;
    });
    row.append(identity, select, approval, sites, save);
    list.append(row);
  }
  if (!data?.length) list.textContent = "No registered users found.";
}

async function loadAnnouncements() {
  const panel = $("#announcementAdminPanel");
  const isOffice = ["admin", "hse_manager", "office_user"].includes(cloudProfile?.role) && cloudProfile?.approval_status === "approved";
  if (panel) panel.hidden = !isOffice;
  if (!supabaseClient || !cloudUser || cloudProfile?.approval_status !== "approved") {
    announcements = []; renderAnnouncements(); return;
  }
  const { data, error } = await supabaseClient.from("hse_messages")
    .select("id,title,body,target_all,target_site_ids,created_at,created_by")
    .order("created_at", { ascending: false }).limit(30);
  if (error) {
    announcements = [];
    const errorNode = $("#announcementError");
    if (errorNode && isOffice) errorNode.textContent = `Announcements unavailable: ${error.message}`;
    renderAnnouncements();
    return;
  }

  announcements = data || [];
  if (!announcements.length) { renderAnnouncements(); return; }

  // Record that the signed-in, approved user has viewed the dashboard notices.
  // Insert-only + primary-key conflict protection avoids overwriting the first read timestamp.
  const announcementIds = announcements.map((item) => item.id);
  const { data: ownReads, error: ownReadError } = await supabaseClient
    .from("hse_message_reads")
    .select("message_id,read_at")
    .eq("user_id", cloudUser.id)
    .in("message_id", announcementIds);
  const ownReadIds = new Set((ownReads || []).map((entry) => entry.message_id));
  if (!ownReadError) {
    const unreadIds = announcements.filter((item) => !ownReadIds.has(item.id)).map((item) => item.id);
    if (unreadIds.length) {
      const { error: markError } = await supabaseClient.from("hse_message_reads").upsert(
        unreadIds.map((messageId) => ({ message_id: messageId, user_id: cloudUser.id })),
        { onConflict: "message_id,user_id", ignoreDuplicates: true }
      );
      if (markError) console.warn("Announcement read receipt could not be saved:", markError.message);
      else unreadIds.forEach((id) => ownReadIds.add(id));
    }
  } else {
    console.warn("Announcement read receipts unavailable:", ownReadError.message);
  }

  // Office users can see aggregate read counts; site users can see only their own status.
  const visibleReads = [];
  let visibleReadError = null;
  // Page through all receipts for these 30 notices; Supabase's default row cap
  // must not silently under-report readership on larger project teams.
  for (let offset = 0; offset < 100000; offset += 1000) {
    const { data: page, error: pageError } = await supabaseClient
      .from("hse_message_reads")
      .select("message_id,user_id,read_at")
      .in("message_id", announcementIds)
      .order("message_id", { ascending: true })
      .order("user_id", { ascending: true })
      .range(offset, offset + 999);
    if (pageError) { visibleReadError = pageError; break; }
    visibleReads.push(...(page || []));
    if (!page || page.length < 1000) break;
  }
  const readCounts = new Map();
  const myReadSet = new Set();
  if (!visibleReadError) for (const receipt of visibleReads) {
    readCounts.set(receipt.message_id, (readCounts.get(receipt.message_id) || 0) + 1);
    if (receipt.user_id === cloudUser.id) myReadSet.add(receipt.message_id);
  }
  announcements = announcements.map((item) => ({
    ...item,
    readByMe: myReadSet.has(item.id) || ownReadIds.has(item.id),
    readCount: readCounts.get(item.id) || 0
  }));
  renderAnnouncements();
}

function renderAnnouncements() {
  const panel = $("#announcementPanel");
  const list = $("#announcementList");
  if (!panel || !list) return;
  panel.hidden = !announcements.length;
  list.innerHTML = announcements.map((item) => {
    const stamp = item.created_at ? new Date(item.created_at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "";
    const target = item.target_all ? "All project sites" : (item.target_site_ids || []).join(", ");
    const receiptLabel = ["admin", "hse_manager", "office_user"].includes(cloudProfile?.role)
      ? `Seen by ${item.readCount || 0} user(s)`
      : (item.readByMe ? "Read" : "Unread");
    return `<article class="announcement-card"><div class="announcement-meta"><strong>${escapeHTML(item.title || "HSE Announcement")}</strong><time>${escapeHTML(stamp)}</time></div><p>${escapeHTML(item.body || "")}</p><small>${escapeHTML(target)} · ${escapeHTML(receiptLabel)}</small><div class="announcement-actions"><button type="button" class="button button-outline" data-share-announcement="${escapeHTML(item.id)}">Share / WhatsApp</button></div></article>`;
  }).join("");
  list.querySelectorAll("[data-share-announcement]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = announcements.find((entry) => entry.id === button.dataset.shareAnnouncement);
      if (item) shareAnnouncement(item);
    });
  });
}

async function publishAnnouncement() {
  const errorNode = $("#announcementError");
  const title = $("#announcementTitle").value.trim();
  const body = $("#announcementBody").value.trim();
  const rawSites = $("#announcementSites").value.trim();
  const validSites = new Set(["dam-side", "power-house", "tunnel-underground", "crusher-plant", "switchyard", "other-areas"]);
  const targetSites = [...new Set(rawSites.split(",").map((v) => v.trim()).filter(Boolean))];
  errorNode.textContent = "";
  if (!supabaseClient || !cloudUser || !["admin", "hse_manager", "office_user"].includes(cloudProfile?.role) || cloudProfile?.approval_status !== "approved") {
    errorNode.textContent = "صرف منظور شدہ Office User یہ اعلان جاری کر سکتا ہے۔"; return;
  }
  if (!title || !body) { errorNode.textContent = "عنوان اور پیغام دونوں درج کریں۔"; return; }
  if (targetSites.some((site) => !validSites.has(site))) { errorNode.textContent = "Site ID درست نہیں۔ فہرست کے مطابق درج کریں۔"; return; }
  const button = $("#sendAnnouncement"); button.disabled = true;
  const { error } = await supabaseClient.from("hse_messages").insert({
    title, body, target_all: targetSites.length === 0, target_site_ids: targetSites,
    target_user_ids: [], created_by: cloudUser.id
  });
  button.disabled = false;
  if (error) { errorNode.textContent = `اعلان شائع نہیں ہوا: ${error.message}`; return; }
  $("#announcementTitle").value = ""; $("#announcementBody").value = ""; $("#announcementSites").value = "";
  errorNode.textContent = "اعلان Cloud میں محفوظ ہو گیا۔";
  await loadAnnouncements();
}

async function updateCloudSyncCount() {
  if (!supabaseClient || !cloudUser) return;
  const { count, error } = await supabaseClient
    .from("hse_records")
    .select("id", { count: "exact", head: true });
  if (!error) $("#cloudSyncedCount").textContent = String(count || 0);
}

async function uploadRecordEvidence(record) {
  const images = [];
  for (let index = 0; index < (record.images || []).length; index++) {
    const item = record.images[index];
    if (item.storagePath) { images.push({ ...item, data: undefined }); continue; }
    if (!item.data || !/^data:(image|video)\//i.test(item.data)) { images.push(item); continue; }
    const response = await fetch(item.data);
    const blob = await response.blob();
    const extension = (item.type || blob.type || 'image/jpeg').split('/')[1].split(';')[0].replace(/[^a-z0-9]/gi, '') || 'jpg';
    const safeName = `${String(index + 1).padStart(2, '0')}-${Date.now()}.${extension}`;
    const evidenceOwnerId = record.createdBy || cloudUser.id;
    const path = `${evidenceOwnerId}/${record.id}/${safeName}`;
    const { error } = await supabaseClient.storage.from('hse-evidence').upload(path, blob, {
      contentType: blob.type || item.type || 'application/octet-stream', upsert: false
    });
    if (error) throw new Error(`Evidence upload failed (${item.name || safeName}): ${error.message}`);
    images.push({ name: item.name || safeName, type: blob.type, storagePath: path });
  }
  return { ...record, images };
}

async function hydrateRecordEvidence(record) {
  const images = await Promise.all((record.images || []).map(async (item) => {
    if (!item.storagePath) return item;
    const { data, error } = await supabaseClient.storage.from('hse-evidence').createSignedUrl(item.storagePath, 3600);
    if (error || !data?.signedUrl) return { ...item, data: '' };
    return { ...item, data: data.signedUrl };
  }));
  return { ...record, images };
}

function cloudRecordPayload(record, cloudRecord) {
  return {
    id: record.id,
    record: cloudRecord,
    updated_at: record.updatedAt || record.createdAt || new Date().toISOString(),
    created_by: record.createdBy || null,
    site_id: record.siteId || null
  };
}

async function syncToCloud() {
  if (!supabaseClient || !cloudUser) throw new Error("Please login first.");
  $("#syncError").textContent = "";
  // Validate the signed-in profile before reading or writing cloud records.
  if (!cloudProfile || cloudProfile.approval_status !== "approved") {
    throw new Error("Your account is awaiting HSE Admin approval.");
  }
  const allowedRoles = ["admin", "hse_manager", "office_user", "site_officer", "reporter"];
  if (!allowedRoles.includes(cloudProfile.role)) {
    throw new Error("Your account does not have an authorized HSE role.");
  }
  const canManageAll = ["admin", "hse_manager", "office_user"].includes(cloudProfile.role);
  const assignedSites = Array.isArray(cloudProfile.assigned_site_ids) ? cloudProfile.assigned_site_ids : [];
  if (!canManageAll && assignedSites.length === 0) {
    throw new Error("HSE Admin must assign at least one site before you can sync records.");
  }
  const { data: remoteRows, error: readError } = await supabaseClient
    .from("hse_records")
    .select("id,record,updated_at,created_by,site_id")
    .order("updated_at", { ascending: false });
  if (readError) throw readError;

  // Match the database RLS ownership rule: non-office users may work only
  // with their own records, and only within an assigned site.
  const canSeeRecord = (record) =>
    canManageAll || (
      ["site_officer", "reporter"].includes(cloudProfile?.role) &&
      record.createdBy === cloudUser.id &&
      assignedSites.includes(record.siteId)
    );
  // Keep legacy records without an owner in a local recovery area. Never show them
  // in another signed-in user's working set and never assign them to the current user.
  const unassigned = records.filter((record) => !record.createdBy);
  if (unassigned.length) {
    let recovery = [];
    try { recovery = JSON.parse(localStorage.getItem("bhpp-hse-unassigned-records") || "[]"); } catch (_) {}
    const recoveryMap = new Map(recovery.map((record) => [record.id, record]));
    unassigned.forEach((record) => recoveryMap.set(record.id, record));
    localStorage.setItem("bhpp-hse-unassigned-records", JSON.stringify([...recoveryMap.values()]));
  }
  const safeLocalRecords = records.filter((record) =>
    record.createdBy && canSeeRecord(record)
  );
  const merged = new Map(safeLocalRecords.map((record) => [record.id, record]));
  for (const row of remoteRows || []) {
    const remote = { ...row.record, siteId: row.site_id || row.record?.siteId || null, createdBy: row.created_by || row.record?.createdBy || null };
    if (!remote?.id || !canSeeRecord(remote)) continue;
    const local = merged.get(remote.id);
    if (!local || new Date(row.updated_at || 0) > new Date(local.updatedAt || local.createdAt || 0)) {
      merged.set(remote.id, await hydrateRecordEvidence(remote));
    }
  }

  const remoteIds = new Set((remoteRows || []).map((row) => row.id));
  const validSiteIds = new Set(["dam-side", "power-house", "tunnel-underground", "crusher-plant", "switchyard", "other-areas"]);
  const uploadRecords = [...merged.values()].filter((record) => {
    if (!record.createdBy || !record.siteId || !validSiteIds.has(record.siteId)) return false;
    if (!canSeeRecord(record)) return false;
    // Office roles may update records already present in the cloud, but must
    // not create a new row on behalf of another user's identity.
    if (canManageAll) return record.createdBy === cloudUser.id || remoteIds.has(record.id);
    return record.createdBy === cloudUser.id && assignedSites.includes(record.siteId);
  });
  for (const record of uploadRecords) merged.set(record.id, record);
  const payload = [];
  for (const record of uploadRecords) {
    const cloudRecord = await uploadRecordEvidence(record);
    const localWithPaths = { ...record, images: (record.images || []).map((item, index) => ({ ...item, storagePath: cloudRecord.images?.[index]?.storagePath || item.storagePath })) };
    merged.set(record.id, localWithPaths);
    payload.push(cloudRecordPayload(record, cloudRecord));
  }
  if (payload.length) {
    const { error: writeError } = await supabaseClient
      .from("hse_records")
      .upsert(payload, { onConflict: "id" });
    if (writeError) throw writeError;
  }

  records = [...merged.values()];
  await persistAll(records);
  refresh();
  await updateCloudSyncCount();
  $("#cloudSyncCount").textContent = String(records.length);
  setCloudStatus("online", "Synced");
  setTimeout(() => setCloudStatus("online", "Cloud"), 1800);
  return records.length;
}

async function deleteCloudRecord(id) {
  if (!supabaseClient || !cloudUser) return;
  const { error } = await supabaseClient.from("hse_records").delete().eq("id", id);
  if (error) throw error;
}

const LEGACY_MODULE_MAP = {
  ...MODULE_ALIASES,
  "HSE Governance & Project HSE Coordination": "Project Management & Controls",
  "HSE Management & Implementation": "HSE Management System",
  "Permit to Work & Isolation Control": "PTW & Isolation Management",
  "Training, Competency & Awareness": "Training & Competency",
  "Inspection, Audit & Compliance Assurance": "Inspection & Audit",
  "Civil & Dam Construction Safety": "Civil, Dam & Tunnelling Safety",
  "Mechanical Installation & Maintenance Safety": "Mechanical, Electrical & Commissioning Safety",
  "Plant, Machinery & Equipment Safety": "Plant, Lifting, Transport & Warehouse",
  "Occupational Health & Industrial Hygiene": "Occupational Health, Welfare & Environment",
  "HSE Documentation & Document Control": "HSE Documentation & Records",
  "Tunnel & Underground Construction Safety": "Civil, Dam & Tunnelling Safety",
  "Occupational Health & Welfare": "Occupational Health, Welfare & Environment"
};
function normalizeLegacyRecord(record) {
  const mapped = LEGACY_MODULE_MAP[record.module];
  return mapped ? { ...record, legacyModule: record.legacyModule || record.module, module: mapped } : record;
}
function moduleByName(name) {
  return MODULES.find((module) => module.name === (LEGACY_MODULE_MAP[name] || name)) || MODULES[0];
}

// Categories moved into dedicated modules remain available when editing historical records.
const LEGACY_CATEGORIES = {
  "Incident, Near Miss & Medical Management": ["Good Observation", "Bad Observation", "Unsafe Act", "Unsafe Condition", "Corrective Action", "Investigation", "Root Cause Analysis", "Lessons Learned"],
  "HSE Reporting & KPI": ["Daily HSE Logbook"],
  "Occupational Health, Welfare & Environment": ["PPE Management", "PPE Issue / Return", "PPE Inspection / Replacement", "Environmental Monitoring", "Waste Management", "Chemical / Spill Management", "Dust Suppression", "Wastewater / Sedimentation"]
};

function t(key) {
  return UI_TEXT[currentLanguage]?.[key] || UI_TEXT.en[key] || key;
}

function interpolate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}

function tContent(value) {
  const text = String(value ?? "");
  if (currentLanguage === "en" || !text) return text;
  const fieldIndex = currentLanguage === "ur" ? 0 : 1;
  if (FIELD_LABELS[text]) return FIELD_LABELS[text][fieldIndex];
  if (TERM_PHRASES[currentLanguage]?.[text]) return TERM_PHRASES[currentLanguage][text];
  const moduleIndex = MODULES.findIndex((module) => module.name === text);
  if (moduleIndex >= 0) return MODULE_NAMES[currentLanguage]?.[moduleIndex] || text;
  const terms = TECH_TERMS[currentLanguage];
  return text.replace(/[A-Za-z][A-Za-z0-9/-]*/g, (word) => terms[word.toLowerCase()] || word);
}

function translateStaticText() {
  const selectedRisk = $("#recordRisk").value;
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.documentElement.lang = currentLanguage === "ur" ? "ur" : currentLanguage;
  document.documentElement.dir = currentLanguage === "ur" ? "rtl" : "ltr";
  $("#languageSelector").value = currentLanguage;
  $("#todayLabel").textContent = new Intl.DateTimeFormat(currentLanguage === "zh" ? "zh-CN" : currentLanguage === "ur" ? "ur-PK" : "en-GB", { dateStyle: "medium", timeZone: "Asia/Karachi" }).format(new Date());
  $("#pageTitle").textContent = activeModule ? tContent(activeModule) : t("titleDashboard");
  $("#pageSubtitle").textContent = activeModule ? t("moduleSubtitle") : t("projectDashboard");
  $("#crumbCurrent").textContent = activeModule ? tContent(activeModule) : t("dashboard");
  $("#dialogTitle").textContent = currentRecordId ? t("editRecordTitle") : t("newRecordTitle");
  $("#detailTitle").textContent = t("records");
  $("#recordRisk").innerHTML = ["Low", "Medium", "High", "Critical"].map((risk) => `<option value="${risk}">${escapeHTML(tContent(risk))}</option>`).join("");
  if (["Low", "Medium", "High", "Critical"].includes(selectedRisk)) $("#recordRisk").value = selectedRisk;
  $("#recordRisk").setAttribute("aria-label", t("riskLevel"));
  $("#moduleFilter").setAttribute("aria-label", t("allModules"));
  $("#statusFilter").setAttribute("aria-label", t("allStatus"));
  $("#searchInput").setAttribute("aria-label", t("searchRecords"));
  $("#newRecordBtn").setAttribute("aria-label", t("newRecord"));
  $("#closeDialog").setAttribute("aria-label", t("close"));
  $("#closeDetails").setAttribute("aria-label", t("close"));
}

function moduleShortName(name) {
  return name.replace(/ & /g, " / ");
}

function statusIsClosed(status) {
  return CLOSED_STATUSES.has(String(status || "").trim().toLowerCase());
}

function renderModuleNavigation() {
  $("#moduleCount").textContent = String(MODULES.length);
  const selectedFilter = $("#moduleFilter")?.value || "";
  const selectedRecordModule = $("#recordModule")?.value || "";
  $("#moduleNav").innerHTML = MODULES.map((module, index) =>
    `<button class="module-link${activeModule === module.name ? " active" : ""}" data-module="${escapeHTML(module.name)}"><span class="module-num">${String(index + 1).padStart(2, "0")}</span><span>${escapeHTML(tContent(module.name))}</span></button>`
  ).join("");
  $("#moduleFilter").innerHTML = `<option value="">${escapeHTML(t("allModules"))}</option>${MODULES.map((module) => `<option value="${escapeHTML(module.name)}">${escapeHTML(tContent(module.name))}</option>`).join("")}`;
  $("#recordModule").innerHTML = MODULES.map((module) => `<option value="${escapeHTML(module.name)}">${escapeHTML(tContent(module.name))}</option>`).join("");
  if (MODULES.some((module) => module.name === selectedFilter)) $("#moduleFilter").value = selectedFilter;
  if (MODULES.some((module) => module.name === selectedRecordModule)) $("#recordModule").value = selectedRecordModule;
}

function renderDashboard() {
  const all = records.length;
  const open = records.filter((record) => !statusIsClosed(record.status)).length;
  const closed = all - open;
  const highRisk = records.filter((record) => ["high", "critical"].includes(String(record.risk || "").toLowerCase())).length;
  const stats = [
    { title: t("statsTotal"), value: all, note: t("statsLocal"), icon: "▤" },
    { title: t("statsOpen"), value: open, note: t("statsAttention"), icon: "◷" },
    { title: t("statsClosed"), value: closed, note: t("statsDone"), icon: "✓" },
    { title: t("statsHigh"), value: highRisk, note: t("statsHighNote"), icon: "⚠" }
  ];
  $("#statsGrid").innerHTML = stats.map((stat) => `<article class="stat-card"><div class="stat-top"><span>${stat.title}</span><span class="stat-icon">${stat.icon}</span></div><div class="stat-value">${stat.value}</div><div class="stat-note">${stat.note}</div></article>`).join("");
  const risks = ["Low", "Medium", "High", "Critical"];
  $("#riskOverview").innerHTML = risks.map((risk) => {
    const count = records.filter((record) => record.risk === risk).length;
    const pct = all ? Math.round((count / all) * 100) : 0;
    return `<div class="risk-item"><span class="risk-label"><i class="risk-fill risk-${risk.toLowerCase()}" style="width:7px;height:7px;border-radius:50%"></i>${escapeHTML(tContent(risk))}</span><strong class="risk-number">${count}</strong><div class="risk-bar"><div class="risk-fill risk-${risk.toLowerCase()}" style="width:${pct}%"></div></div></div>`;
  }).join("");
  const counts = MODULES.map((module) => ({ name: module.name, count: records.filter((record) => record.module === module.name).length })).filter((item) => item.count).sort((a, b) => b.count - a.count).slice(0, 4);
  const max = Math.max(1, ...counts.map((item) => item.count));
  $("#moduleActivity").innerHTML = counts.length ? counts.map((item) => `<div class="activity-row"><span class="activity-name" title="${escapeHTML(tContent(item.name))}">${escapeHTML(moduleShortName(tContent(item.name)))}</span><div class="activity-bar"><div class="activity-fill" style="width:${Math.round(item.count / max * 100)}%"></div></div><span class="activity-count">${item.count}</span></div>`).join("") : `<span class="field-hint">${escapeHTML(t("noActivity"))}</span>`;
}

function recordTitle(record) {
  return record.activity || record.category || "HSE Record";
}

function renderRecords() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const moduleFilter = $("#moduleFilter").value;
  const statusFilter = $("#statusFilter").value;
  const filtered = records.filter((record) => {
    const matchModule = !moduleFilter || record.module === moduleFilter;
    const matchStatus = !statusFilter || record.status === statusFilter;
    const searchable = `${JSON.stringify(record)} ${tContent(record.module)} ${tContent(record.category)} ${tContent(record.status)} ${tContent(record.risk)}`.toLowerCase();
    return matchModule && matchStatus && (!query || searchable.includes(query));
  }).sort((a, b) => `${b.date || ""}${b.time || ""}`.localeCompare(`${a.date || ""}${a.time || ""}`));
  $("#recordsCount").textContent = t("recordsShown").replace("{count}", String(filtered.length));
  $("#recordsTitle").textContent = activeModule ? moduleShortName(tContent(activeModule)) : t("records");
  $("#recordsBody").innerHTML = filtered.map((record) => {
    const risk = String(record.risk || "Low").toLowerCase();
    const statusClass = statusIsClosed(record.status) ? "closed" : /active|progress|issued|investigation/i.test(record.status) ? "active" : "";
    return `<tr>
      <td><div class="record-title">${escapeHTML(recordTitle(record))}</div><div class="record-meta">${escapeHTML(record.category || "")}${record.reporter ? ` · ${escapeHTML(record.reporter)}` : ""}</div></td>
      <td><span class="module-pill">${escapeHTML(moduleShortName(tContent(record.module || "")))}</span></td>
      <td>${escapeHTML(record.location || "—")}</td>
      <td><span class="risk-badge ${risk}">${escapeHTML(tContent(record.risk || "Low"))}</span></td>
      <td><span class="status-badge ${statusClass}">${escapeHTML(tContent(record.status || "—"))}</span></td>
      <td>${escapeHTML(record.date || "—")}</td>
      <td><div class="row-actions"><button data-detail="${escapeHTML(record.id)}" title="تفصیل دیکھیں" aria-label="View">↗</button><button data-edit="${escapeHTML(record.id)}" title="ترمیم کریں" aria-label="Edit">✎</button></div></td>
    </tr>`;
  }).join("");
  $("#emptyState").hidden = filtered.length !== 0;
  $("table").hidden = filtered.length === 0;
}

function refresh() {
  renderDashboard();
  renderRecords();
}

function updateCategories() {
  const module = moduleByName($("#recordModule").value);
  const sameModule = renderedFormModule === module.name;
  const previousCategory = $("#recordCategory").value;
  const previousStatus = $("#recordStatus").value;
  const previousExtra = sameModule ? Object.fromEntries([...document.querySelectorAll("[data-extra]")].map((input) => [input.dataset.extra, input.value])) : {};
  const previousChecklist = sameModule ? Object.fromEntries([...document.querySelectorAll("[data-checklist]")].map((input) => [input.dataset.checklist, input.value])) : {};
  $("#recordCategory").innerHTML = module.categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(tContent(category))}</option>`).join("");
  $("#recordStatus").innerHTML = module.statuses.map((status) => `<option value="${escapeHTML(status)}">${escapeHTML(tContent(status))}</option>`).join("");
  if (module.categories.includes(previousCategory)) $("#recordCategory").value = previousCategory;
  if (module.statuses.includes(previousStatus)) $("#recordStatus").value = previousStatus;
  const fields = module.fields || [];
  $("#moduleFields").innerHTML = fields.length ? `<div class="module-extra-grid">${fields.map((field) => `<label class="field">${escapeHTML(tContent(field.label))}<input data-extra="${escapeHTML(field.key)}" type="${field.type || "text"}" ${field.type === "number" ? 'min="0"' : ""} maxlength="${field.type === "number" || field.type === "date" ? "" : "200"}"></label>`).join("")}</div>` : "";
  renderInspectionChecklist(previousChecklist);
  document.querySelectorAll("[data-extra]").forEach((input) => { input.value = previousExtra[input.dataset.extra] || ""; });
  renderedFormModule = module.name;
}

function renderInspectionChecklist(previousValues = {}, preserve = true) {
  const active = $("#recordModule").value === "Inspection & Audit";
  const category = $("#recordCategory").value;
  $("#checklistField").hidden = !active;
  if (!active) { $("#checklistItems").innerHTML = ""; return; }
  const items = CHECKLIST_TEMPLATES[category] || CHECKLISTS.slice(0, 8);
  $("#checklistItems").innerHTML = items.map((item, index) => `<label class="checklist-row"><span>${escapeHTML(tContent(item))}</span><select data-checklist="${index}" data-checklist-label="${escapeHTML(item)}"><option value="">${escapeHTML(t("notChecked"))}</option><option value="Pass">${escapeHTML(t("pass"))}</option><option value="Fail">${escapeHTML(t("fail"))}</option><option value="N/A">${escapeHTML(t("notApplicable"))}</option></select></label>`).join("");
  if (preserve) document.querySelectorAll("[data-checklist]").forEach((input) => { input.value = previousValues[input.dataset.checklist] || ""; });
}

function resetForm(record = null) {
  currentRecordId = record?.id || null;
  $("#recordForm").reset();
  renderedFormModule = "";
  $("#formError").textContent = "";
  $("#recordDate").value = record?.date || pkDate();
  $("#recordTime").value = record?.time || "";
  $("#recordRisk").value = record?.risk || "Low";
  $("#recordModule").value = record?.module || activeModule || MODULES[0].name;
  updateCategories();
  if (record) {
    const legacySourceModule = record.legacyModule || record.module;
    const availableCategories = [...(moduleByName(record.module).categories || []), ...(LEGACY_CATEGORIES[legacySourceModule] || [])];
    if (record.category && !availableCategories.includes(record.category)) availableCategories.push(record.category);
    const categorySelect = $("#recordCategory");
    for (const category of availableCategories) {
      if (![...categorySelect.options].some((option) => option.value === category)) {
        const option = document.createElement("option"); option.value = category; option.textContent = `${tContent(category)} · Legacy`; categorySelect.append(option);
      }
    }
    categorySelect.value = record.category || "";
    renderInspectionChecklist({}, false);
    $("#recordActivity").value = record.activity || "";
    $("#recordStatus").value = record.status || "";
    $("#recordLocation").value = record.location || "";
    $("#recordSite").value = record.siteId || "";
    $("#recordReporter").value = record.reporter || "";
    $("#recordDescription").value = record.description || "";
    $("#recordAction").value = record.action || "";
    document.querySelectorAll("[data-extra]").forEach((input) => { input.value = record.extra?.[input.dataset.extra] || ""; });
    document.querySelectorAll("[data-checklist]").forEach((input) => { input.value = record.checklist?.[input.dataset.checklist] || ""; });
    $("#existingImages").innerHTML = (record.images || []).map((image) => `<span class="existing-image">${escapeHTML(image.name || "تصویر")}</span>`).join("");
    $("#dialogTitle").textContent = t("editRecordTitle");
  } else {
    $("#existingImages").innerHTML = "";
    $("#dialogTitle").textContent = t("newRecordTitle");
  }
}

function openForm(record = null) {
  resetForm(record);
  $("#recordDialog").showModal();
}

function closeForm() {
  $("#recordDialog").close();
}

function newId() {
  return window.crypto?.randomUUID ? crypto.randomUUID() : `hse-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function processEvidenceFile(file) {
  const isImage = file.type.startsWith("image/");
  const isVideo = ["video/mp4", "video/webm"].includes(file.type);
  const limit = isImage ? 8 * 1024 * 1024 : 20 * 1024 * 1024;
  if (!isImage && !isVideo) throw new Error(`Unsupported evidence format: ${file.name}. Use an image, MP4 or WebM video.`);
  if (file.size > limit) throw new Error(`${file.name}: ${isImage ? "Image" : "Video"} exceeds the ${isImage ? "8 MB" : "20 MB"} limit.`);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read evidence file: ${file.name}`));
    reader.onload = () => {
      if (isVideo) {
        resolve({ name: file.name, type: file.type, data: reader.result, size: file.size });
        return;
      }
      const image = new Image();
      image.onerror = () => reject(new Error(`Could not process image: ${file.name}`));
      image.onload = () => {
        const scale = Math.min(1, 1500 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve({ name: file.name, type: "image/jpeg", data: canvas.toDataURL("image/jpeg", 0.78) });
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function submitRecord(event) {
  event.preventDefault();
  $("#formError").textContent = "";
  const submitButton = $("#recordForm button[type=submit]");
  submitButton.disabled = true;
  try {
    const module = $("#recordModule").value;
    const selectedSiteId = $("#recordSite").value;
    if (cloudUser) {
      if (!cloudProfile || cloudProfile.approval_status !== "approved") {
        throw new Error("Your account is awaiting HSE Admin approval. You cannot submit cloud records yet.");
      }
      const officeRole = ["admin", "hse_manager", "office_user"].includes(cloudProfile.role);
      const assignedSites = Array.isArray(cloudProfile.assigned_site_ids) ? cloudProfile.assigned_site_ids : [];
      if (!officeRole && (!["site_officer", "reporter"].includes(cloudProfile.role) || !assignedSites.includes(selectedSiteId))) {
        throw new Error("This site is not assigned to your account. Please contact HSE Admin.");
      }
    }
    const extra = {};
    document.querySelectorAll("[data-extra]").forEach((input) => {
      if (input.value.trim()) extra[input.dataset.extra] = input.value.trim();
    });
    const checklist = {};
    const checklistLabels = {};
    document.querySelectorAll("[data-checklist]").forEach((input) => {
      if (input.value) {
        checklist[input.dataset.checklist] = input.value;
        checklistLabels[input.dataset.checklist] = input.dataset.checklistLabel || CHECKLISTS[Number(input.dataset.checklist)] || `Checklist ${input.dataset.checklist}`;
      }
    });
    const previous = currentRecordId ? records.find((item) => item.id === currentRecordId) : null;
    const newImages = await Promise.all([...$("#recordImages").files].map(processEvidenceFile));
    const record = {
      ...(previous || {}),
      id: currentRecordId || newId(),
      module,
      category: $("#recordCategory").value,
      activity: $("#recordActivity").value.trim(),
      status: $("#recordStatus").value,
      risk: $("#recordRisk").value,
      date: $("#recordDate").value,
      time: $("#recordTime").value,
      siteId: selectedSiteId,
      location: $("#recordLocation").value.trim(),
      reporter: $("#recordReporter").value.trim() || cloudProfile?.full_name || cloudUser?.email || "",
      // Keep the original submitter identity when an existing record is edited.
      // Only a newly created record receives the identity of the current session.
      submitterName: previous
        ? (previous.submitterName || previous.reporter || "")
        : (cloudProfile?.full_name || cloudUser?.email || $("#recordReporter").value.trim() || ""),
      submitterPhone: previous ? (previous.submitterPhone || null) : (cloudProfile?.phone || null),
      submitterAvatar: previous ? (previous.submitterAvatar || null) : (cloudProfile?.avatar_url || null),
      submitterUserId: previous ? (previous.submitterUserId || previous.createdBy || null) : (cloudUser?.id || null),
      description: $("#recordDescription").value.trim(),
      action: $("#recordAction").value.trim(),
      extra,
      checklist,
      checklistLabels: Object.keys(checklistLabels).length ? checklistLabels : (previous?.checklistLabels || {}),
      images: [...(previous?.images || []), ...newImages],
      createdAt: previous?.createdAt || new Date().toISOString(),
      createdBy: previous?.createdBy || cloudUser?.id || null,
      updatedAt: new Date().toISOString()
    };
    await persistRecord(record);
    records = records.filter((item) => item.id !== record.id).concat(record);
    const failed = module === "Inspection & Audit"
      ? Object.entries(checklist).filter(([, value]) => value === "Fail")
      : [];
    for (const [index] of failed) {
      const failedItemLabel = record.checklistLabels?.[index] || CHECKLISTS[Number(index)] || `Checklist ${index}`;
      const followUpTitle = `Unsafe Condition: ${failedItemLabel}`;
      if (records.some((item) => item.extra?.sourceRecordId === record.id && item.activity === followUpTitle)) continue;
      const followUp = {
        id: newId(),
        module: "Corrective Action Management",
        category: "Inspection Finding",
        activity: followUpTitle,
        status: "Open",
        risk: record.risk,
        date: record.date,
        time: record.time,
        siteId: record.siteId,
        location: record.location,
        reporter: record.reporter,
        description: `Inspection follow-up from ${record.activity || record.category}. ${failedItemLabel} failed.`,
        action: record.action,
        extra: { sourceRecordId: record.id },
        checklist: {},
        images: [],
        createdAt: new Date().toISOString(),
        createdBy: record.createdBy || null,
        updatedAt: new Date().toISOString()
      };
      await persistRecord(followUp);
      records.push(followUp);
    }
    if (supabaseClient && cloudUser) {
      syncToCloud().catch((error) => console.warn("Background cloud sync failed:", error.message));
    }
    closeForm();
    updateStatusFilter();
    refresh();
  } catch (error) {
    $("#formError").textContent = error.message || t("recordSaveError");
  } finally {
    submitButton.disabled = false;
  }
}

function showDetails(id) {
  const record = records.find((item) => item.id === id);
  if (!record) return;
  selectedRecordId = id;
  $("#detailTitle").textContent = recordTitle(record);
  const details = [
    [t("module"), tContent(record.module)], [t("category"), tContent(record.category)], [t("activity"), record.activity], [t("status"), tContent(record.status)],
    [t("risk"), tContent(record.risk)], [`${t("date")} / ${t("time")}`, `${record.date || ""} ${record.time || ""}`], [t("location"), record.location],
    [t("reporter"), record.reporter], ["Submitter phone", record.submitterPhone], [t("description"), record.description], [t("correctiveAction"), record.action],
    ...Object.entries(record.extra || {}).map(([key, value]) => [key, value]),
    ...Object.entries(record.checklist || {}).map(([key, value]) => [tContent(record.checklistLabels?.[key] || CHECKLISTS[Number(key)] || `Checklist ${key}`), value === "Fail" ? t("fail") : value === "Pass" ? t("pass") : value])
  ].filter(([, value]) => value);
  const infoHtml = details.map(([label, value]) => `<div class="detail-item${String(value).length > 100 ? " wide" : ""}"><span class="detail-label">${escapeHTML(label)}</span><div class="detail-value">${escapeHTML(value)}</div></div>`).join("");
  const imagesHtml = record.images?.length ? `<div class="detail-item wide"><span class="detail-label">${escapeHTML(t("attachments"))}</span><div class="detail-images">${record.images.map((item) => item.type?.startsWith("video/") ? `<video src="${escapeHTML(item.data || "")}" controls playsinline preload="metadata" aria-label="${escapeHTML(item.name || "HSE video evidence")}"></video>` : `<img src="${escapeHTML(item.data || "")}" alt="${escapeHTML(item.name || t("image"))}">`).join("")}</div></div>` : "";
  $("#detailContent").innerHTML = `<div class="detail-content-grid">${infoHtml}${imagesHtml || ""}</div>`;
  if (record.submitterPhone) appendContactActions($("#detailContent"), record.submitterPhone, `BHPP-CGGC HSE report by ${record.submitterName || record.reporter || "Site user"}`);
  renderRecordConversation(record);
  $("#recordReplyText").value = "";
  $("#recordReplyError").textContent = "";
  $("#detailDialog").showModal();
}

function renderRecordConversation(record) {
  const thread = Array.isArray(record.conversation) ? record.conversation : [];
  const node = $("#recordConversation");
  if (!node) return;
  node.innerHTML = thread.length ? thread.map((message) => `
    <article class="conversation-message">
      <div class="conversation-meta"><strong>${escapeHTML(message.author || "HSE User")}</strong><time>${escapeHTML(message.at ? new Date(message.at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "")}</time></div>
      <p>${escapeHTML(message.text || "")}</p>
    </article>`).join("") : '<p class="cloud-help">ابھی کوئی جواب موجود نہیں۔</p>';
}

async function saveRecordReply() {
  const errorNode = $("#recordReplyError");
  const text = $("#recordReplyText").value.trim();
  errorNode.textContent = "";
  if (!selectedRecordId || !text) { errorNode.textContent = "جواب درج کریں۔"; return; }
  const record = records.find((item) => item.id === selectedRecordId);
  if (!record) { errorNode.textContent = "رپورٹ دستیاب نہیں۔"; return; }
  if (cloudUser && (!cloudProfile || cloudProfile.approval_status !== "approved")) {
    errorNode.textContent = "آپ کا اکاؤنٹ ابھی منظور نہیں ہوا۔"; return;
  }
  const role = cloudProfile?.role || "local-user";
  const author = cloudProfile?.full_name || cloudUser?.email || record.reporter || "HSE User";
  const message = { id: crypto.randomUUID ? crypto.randomUUID() : `msg-${Date.now()}`, author, role, userId: cloudUser?.id || null, at: new Date().toISOString(), text };
  const updated = { ...record, conversation: [...(Array.isArray(record.conversation) ? record.conversation : []), message], updatedAt: new Date().toISOString() };
  try {
    await persistRecord(updated);
    records = records.map((item) => item.id === updated.id ? updated : item);
    $("#recordReplyText").value = "";
    renderRecordConversation(updated);
    refresh();
    if (supabaseClient && cloudUser) {
      try { await syncToCloud(); renderRecordConversation(records.find((item) => item.id === selectedRecordId) || updated); }
      catch (syncError) { errorNode.textContent = `جواب اس ڈیوائس پر محفوظ ہے، Cloud Sync باقی ہے: ${syncError.message}`; }
    } else {
      errorNode.textContent = "جواب اس ڈیوائس پر محفوظ ہے۔ دوسرے یوزرز تک پہنچانے کے لیے Cloud Login اور Sync ضروری ہے۔";
    }
  } catch (error) {
    errorNode.textContent = `جواب محفوظ نہیں ہو سکا: ${error.message}`;
  }
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportJSON() {
  downloadFile(`${t("jsonBackupFile")}-${pkDate()}.json`, JSON.stringify({ app: "BHPP HSE", version: 26, language: currentLanguage, exportedAt: new Date().toISOString(), records }, null, 2), "application/json");
}

function csvEscape(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

function exportCSV() {
  const headers = ["ID", t("date"), t("time"), t("module"), t("category"), t("activity"), t("status"), t("risk"), t("location"), t("reporter"), t("description"), t("correctiveAction"), t("moduleDetail"), t("checklist"), t("imageCount"), t("createdAt"), t("updatedAt")];
  const rows = records.map((record) => [
    record.id, record.date, record.time, tContent(record.module), tContent(record.category), record.activity, tContent(record.status), tContent(record.risk),
    record.location, record.reporter, record.description, record.action, JSON.stringify(record.extra || {}),
    JSON.stringify(record.checklist || {}), (record.images || []).length, record.createdAt, record.updatedAt
  ]);
  const csv = "\uFEFF" + [headers, ...rows].map((row) => row.map(csvEscape).join(",")).join("\r\n");
  downloadFile(`${t("csvFile")}-${pkDate()}.csv`, csv, "text/csv;charset=utf-8");
}

async function importJSON(file) {
  try {
    const parsed = JSON.parse(await file.text());
    const incoming = Array.isArray(parsed) ? parsed : parsed.records;
    if (!Array.isArray(incoming) || incoming.some((record) => !record || typeof record.id !== "string" || typeof record.module !== "string")) {
      throw new Error(t("emptyBackupError"));
    }
    const merge = confirm(interpolate(t("importConfirm"), { count: incoming.length }));
    const next = merge ? [...records] : [];
    for (const item of incoming) {
      const normalizedItem = normalizeLegacyRecord(item);
      const sanitized = {
        ...normalizedItem,
        module: MODULES.some((module) => module.name === normalizedItem.module) ? normalizedItem.module : MODULES[0].name,
        images: Array.isArray(item.images) ? item.images.filter((image) => image && (image.storagePath || (typeof image.data === "string" && /^data:(image|video)\//.test(image.data)))) : []
      };
      const index = next.findIndex((record) => record.id === sanitized.id);
      if (index >= 0) next[index] = sanitized;
      else next.push(sanitized);
    }
    await persistAll(next);
    records = next;
    refresh();
    alert(interpolate(t("importSuccess"), { count: incoming.length }));
  } catch (error) {
    alert(interpolate(t("importError"), { error: error.message }));
  } finally {
    $("#importInput").value = "";
  }
}

function updateStatusFilter() {
  const selected = $("#statusFilter").value;
  const statuses = [...new Set(records.map((record) => record.status).filter(Boolean))].sort();
  $("#statusFilter").innerHTML = `<option value="">${escapeHTML(t("allStatus"))}</option>${statuses.map((status) => `<option value="${escapeHTML(status)}">${escapeHTML(tContent(status))}</option>`).join("")}`;
  $("#statusFilter").value = selected;
}

function setActiveModule(moduleName) {
  activeModule = moduleName;
  renderModuleNavigation();
  $("#crumbCurrent").textContent = moduleName ? moduleShortName(tContent(moduleName)) : t("dashboard");
  $("#pageTitle").textContent = moduleName ? moduleShortName(tContent(moduleName)) : t("titleDashboard");
  $("#pageSubtitle").textContent = moduleName ? t("moduleSubtitle") : t("projectDashboard");
  $("#moduleFilter").value = moduleName;
  renderRecords();
  $("#sidebar").classList.remove("open");
  $("#sidebarScrim").classList.remove("show");
}

function bindEvents() {
  $("#moduleNav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-module]");
    if (button) setActiveModule(button.dataset.module);
  });
  document.querySelector('[data-view="dashboard"]').addEventListener("click", () => setActiveModule(""));
  $("#newRecordBtn").addEventListener("click", () => openForm());
  $("#emptyNewBtn").addEventListener("click", () => openForm());
  $("#heroNewRecord").addEventListener("click", () => openForm());
  document.querySelectorAll("[data-quick-module]").forEach((button) => {
    button.addEventListener("click", () => {
      setActiveModule(button.dataset.quickModule);
      openForm();
      $("#recordCategory").value = button.dataset.quickCategory;
    });
  });
  $("#closeDialog").addEventListener("click", closeForm);
  $("#cancelDialog").addEventListener("click", closeForm);
  $("#recordModule").addEventListener("change", updateCategories);
  $("#recordCategory").addEventListener("change", () => renderInspectionChecklist({}, false));
  $("#recordForm").addEventListener("submit", submitRecord);
  $("#recordsBody").addEventListener("click", (event) => {
    const detail = event.target.closest("[data-detail]");
    const edit = event.target.closest("[data-edit]");
    if (detail) showDetails(detail.dataset.detail);
    if (edit) openForm(records.find((record) => record.id === edit.dataset.edit));
  });
  $("#searchInput").addEventListener("input", renderRecords);
  $("#moduleFilter").addEventListener("change", () => {
    const moduleName = $("#moduleFilter").value;
    activeModule = moduleName;
    renderModuleNavigation();
    $("#crumbCurrent").textContent = moduleName ? moduleShortName(moduleName) : "Dashboard";
    $("#pageTitle").textContent = moduleName ? moduleShortName(moduleName) : "HSE ڈیش بورڈ";
    renderRecords();
  });
  $("#statusFilter").addEventListener("change", renderRecords);
  $("#languageSelector").addEventListener("change", (event) => {
    currentLanguage = event.target.value;
    localStorage.setItem("bhpp-hse-language", currentLanguage);
    translateStaticText();
    renderModuleNavigation();
    if ($("#recordDialog").open) updateCategories();
    updateStatusFilter();
    refresh();
  });
  $("#backupBtn").addEventListener("click", exportJSON);
  $("#importBtn").addEventListener("click", () => $("#importInput").click());
  $("#csvBtn").addEventListener("click", exportCSV);
  $("#importInput").addEventListener("change", (event) => {
    if (event.target.files[0]) importJSON(event.target.files[0]);
  });
  $("#sendRecordReply")?.addEventListener("click", saveRecordReply);
  $("#closeDetails").addEventListener("click", () => $("#detailDialog").close());
  $("#detailDone").addEventListener("click", () => $("#detailDialog").close());
  $("#detailEdit").addEventListener("click", () => {
    const record = records.find((item) => item.id === selectedRecordId);
    $("#detailDialog").close();
    if (record) openForm(record);
  });
  $("#detailDelete").addEventListener("click", async () => {
    const record = records.find((item) => item.id === selectedRecordId);
    if (!record || !confirm(t("deleteConfirm"))) return;
    try {
      // Confirm the cloud deletion before removing the local copy. If cloud deletion
      // fails, keep the record locally and show the error instead of implying success.
      if (supabaseClient && cloudUser) await deleteCloudRecord(record.id);
      await deletePersisted(record.id);
      records = records.filter((item) => item.id !== record.id);
      $("#detailDialog").close();
      updateStatusFilter();
      refresh();
    } catch (error) {
      alert(interpolate(t("deleteError"), { error: error.message }));
    }
  });
  $("#cloudBtn").addEventListener("click", async () => {
    $("#cloudDialog").showModal();
    const config = readCloudConfig();
    if (!config?.url || !config?.key) {
      showCloudPanel("setup");
    } else if (!supabaseClient) {
      if (initCloudClient()) await refreshCloudSession();
      else showCloudPanel("setup");
    } else {
      await refreshCloudSession();
    }
  });
  $("#closeCloud").addEventListener("click", () => $("#cloudDialog").close());
  $("#saveCloudConfig").addEventListener("click", () => {
    const url = $("#supabaseUrl").value.trim().replace(/\/+$/, "");
    const key = $("#supabaseKey").value.trim();
    $("#cloudSetupError").textContent = "";
    if (!/^https:\/\/[^.]+\.supabase\.co$/.test(url) && !/^https:\/\/.+$/.test(url)) {
      $("#cloudSetupError").textContent = "Valid Supabase HTTPS URL required.";
      showCloudPanel("setup");
      return;
    }
    if (!key) {
      $("#cloudSetupError").textContent = "Publishable / anon key required.";
      showCloudPanel("setup");
      return;
    }
    saveCloudConfig({ url, key });
    if (initCloudClient()) {
      refreshCloudSession();
    }
  });
  $("#refreshAdminUsers")?.addEventListener("click", () => loadAdminUsers());
  $("#sendAnnouncement")?.addEventListener("click", () => publishAnnouncement());
  $("#changeCloudConfig").addEventListener("click", () => {
    const config = readCloudConfig();
    $("#supabaseUrl").value = config?.url || "";
    $("#supabaseKey").value = "";
    showCloudPanel("setup");
  });
  $("#cloudLoginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      $("#cloudError").textContent = "Cloud setup is required first.";
      return;
    }
    $("#cloudError").textContent = "";
    const email = $("#cloudEmail").value.trim();
    const password = $("#cloudPassword").value;
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) $("#cloudError").textContent = error.message;
    else {
      await refreshCloudSession();
      records = (await loadRecords()).map(normalizeLegacyRecord);
      updateStatusFilter();
      refresh();
      if (cloudProfile) syncToCloud().catch((syncError) => { $("#syncError").textContent = syncError.message; });
    }
  });
  $("#cloudSignUp").addEventListener("click", async () => {
    if (!supabaseClient) {
      $("#cloudError").textContent = "Cloud setup is required first.";
      return;
    }
    $("#cloudError").textContent = "";
    const email = $("#cloudEmail").value.trim();
    const password = $("#cloudPassword").value;
    if (!email || password.length < 6) {
      $("#cloudError").textContent = "Valid email and a 6-character password are required.";
      return;
    }
    const { error } = await supabaseClient.auth.signUp({ email, password });
    if (error) $("#cloudError").textContent = error.message;
    else {
      $("#cloudError").textContent = "Account request sent. Check email if confirmation is required.";
    }
  });
  $("#cloudLogout").addEventListener("click", async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    cloudUser = null;
    cloudProfile = null;
    records = (await loadRecords()).map(normalizeLegacyRecord);
    updateStatusFilter();
    refresh();
    setCloudStatus("pending", "Login");
    showCloudPanel("login");
  });
  $("#syncNow").addEventListener("click", async () => {
    try {
      const count = await syncToCloud();
      $("#syncError").textContent = `Synced ${count} records.`;
    } catch (error) {
      $("#syncError").textContent = error.message || "Cloud sync failed.";
    }
  });
  $("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
    $("#sidebarScrim").classList.toggle("show");
  });
  $("#sidebarScrim").addEventListener("click", () => {
    $("#sidebar").classList.remove("open");
    $("#sidebarScrim").classList.remove("show");
  });
  $("#recordDialog").addEventListener("click", (event) => {
    if (event.target === $("#recordDialog")) closeForm();
  });
  $("#detailDialog").addEventListener("click", (event) => {
    if (event.target === $("#detailDialog")) $("#detailDialog").close();
  });
}

async function init() {
  $("#todayLabel").textContent = new Intl.DateTimeFormat("ur-PK", { dateStyle: "medium", timeZone: "Asia/Karachi" }).format(new Date());
  renderModuleNavigation();
  bindEvents();
  translateStaticText();
  if (initCloudClient()) {
    setCloudStatus("pending", "Cloud");
    try { await refreshCloudSession(); } catch (_) { setCloudStatus("pending", "Login"); }
  } else {
    setCloudStatus("", "Offline");
  }
  try {
    db = await openDatabase();
  } catch (error) {
    storageMode = "localStorage";
    console.warn("Using localStorage fallback:", error.message);
  }
  try {
    records = (await loadRecords()).map(normalizeLegacyRecord);
  } catch (error) {
    alert(interpolate(t("storageReadError"), { error: error.message }));
    records = [];
  }
  updateStatusFilter();
  refresh();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => console.warn("PWA offline cache registration failed:", error));
  }
  document.querySelector(".sidebar-foot strong").textContent = storageMode;
}

init();
