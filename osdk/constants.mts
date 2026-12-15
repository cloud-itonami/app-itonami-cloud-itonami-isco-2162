export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2162" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.landscapearchitecturepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2162" as const;
export const ONTOLOGY_DISPLAY_NAME = "Landscape Architecture Design Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 2162 landscape architecture practice where a design-support robot prepares concepts, specifications, and compliance assessments under a governor-gated actor, with the licensed" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/landscape-architecture-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignProject": "entityId",
  "DesignConcept": "entityId",
  "MaterialSpecification": "entityId",
  "ComplianceAssessment": "entityId",
  "ProfessionalSeal": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-design-concept": {
    "objectType": "DesignConcept",
    "primaryKey": "entityId"
  },
  "submit-compliance-check": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "entityId"
  },
  "apply-professional-seal": {
    "objectType": "ProfessionalSeal",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "update-material-specification": {
    "objectType": "MaterialSpecification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
