import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2162 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDesignProject = defineObject({
  apiName: "DesignProject",
  displayName: "Design Project",
  pluralDisplayName: "Design Projects",
  description: "A landscape architecture engagement managed by the practice, encompassing site analysis, concept development, and final design deliverables.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    siteAddress: str(),
    projectPhase: str(),
    budgetEstimate: dbl(),
    startDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignConcept = defineObject({
  apiName: "DesignConcept",
  displayName: "Design Concept",
  pluralDisplayName: "Design Concepts",
  description: "A robot-prepared design concept proposal including spatial layout, planting schemes, and material palettes for review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptTitle: str(),
    conceptNarrative: str(),
    robotConfidence: dbl(),
    generatedAt: ts(),
    requiresGovernorApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSpecification = defineObject({
  apiName: "MaterialSpecification",
  displayName: "Material Specification",
  pluralDisplayName: "Material Specifications",
  description: "A robot-drafted specification for hardscape, planting, or structural materials used in landscape construction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    specCategory: str(),
    unitCost: dbl(),
    sustainabilityRating: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "Compliance Assessment",
  pluralDisplayName: "Compliance Assessments",
  description: "An automated environmental compliance check covering stormwater management, habitat protection, and regulatory permit requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentType: str(),
    complianceStatus: str(),
    riskScore: int(),
    permitRequired: bool(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProfessionalSeal = defineObject({
  apiName: "ProfessionalSeal",
  displayName: "Professional Seal",
  pluralDisplayName: "Professional Seals",
  description: "A licensed landscape architect's exclusive stamp or seal applied to final design deliverables, asserting professional responsibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealNumber: str(),
    sealedAt: ts(),
    licenseExpiry: ts(),
    sealAuthority: str(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A record of the Landscape Governor's gate decision on a robot-proposed action, ensuring professional control over design outputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    escalationLevel: int(),
    auditTrailId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsConcept = defineLink({
  apiName: "projectContainsConcept",
  one: {
    object: objDesignProject,
    metadata: {
      apiName: "conceptRecords",
      displayName: "conceptRecords",
      pluralDisplayName: "conceptRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignConcept,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConceptSpecifiesMaterial = defineLink({
  apiName: "conceptSpecifiesMaterial",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "materialRecords",
      displayName: "materialRecords",
      pluralDisplayName: "materialRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSpecification,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectRequiresAssessment = defineLink({
  apiName: "projectRequiresAssessment",
  one: {
    object: objDesignProject,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConceptSealedByProfessional = defineLink({
  apiName: "conceptSealedByProfessional",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "sealRecords",
      displayName: "sealRecords",
      pluralDisplayName: "sealRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProfessionalSeal,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConceptGatedByGovernor = defineLink({
  apiName: "conceptGatedByGovernor",
  one: {
    object: objDesignConcept,
    metadata: {
      apiName: "governorRecords",
      displayName: "governorRecords",
      pluralDisplayName: "governorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "parentConcept",
      displayName: "parentConcept",
      pluralDisplayName: "parentConcept",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateDesignConcept = defineCreateObjectAction({
  objectType: objDesignConcept,
  apiName: "generate-design-concept",
  displayName: "Generate Design Concept",
  description: "Invokes the design-support robot to produce a new design concept for a project, including spatial layout and planting scheme proposals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptTitle: reqStr(),
    conceptNarrative: reqStr(),
    robotConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceAssessment,
  apiName: "submit-compliance-check",
  displayName: "Submit Compliance Check",
  description: "Triggers the robot to run an environmental compliance assessment against current regulatory requirements for the project site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentType: reqStr(),
    complianceStatus: reqStr(),
    riskScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyProfessionalSeal = defineCreateObjectAction({
  objectType: objProfessionalSeal,
  apiName: "apply-professional-seal",
  displayName: "Apply Professional Seal",
  description: "Records the licensed landscape architect's exclusive seal on a design concept, asserting professional responsibility for the final deliverable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealNumber: reqStr(),
    sealedAt: reqTs(),
    licenseExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Logs the Landscape Governor's gate decision on a robot-proposed action, maintaining the audit trail of professional oversight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMaterialSpecification = defineCreateObjectAction({
  objectType: objMaterialSpecification,
  apiName: "update-material-specification",
  displayName: "Update Material Specification",
  description: "Allows a professional reviewer to update cost, sustainability rating, or availability data on a robot-drafted material specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    specCategory: reqStr(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
