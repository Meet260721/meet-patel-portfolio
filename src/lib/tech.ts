import type { ComponentType, SVGProps } from "react";
import type { LogoSlug } from "@/components/TechLogos";
import {
  ActivityIcon,
  BucketIcon,
  CloudIcon,
  CodeIcon,
  CubeIcon,
  DatabaseIcon,
  FlowIcon,
  LambdaIcon,
  LayersIcon,
  SchemaIcon,
  ShieldCheckIcon,
  WarehouseIcon,
  WavesIcon,
  WorkflowIcon,
} from "@/components/Icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
export type TechVisual = { kind: "logo"; slug: LogoSlug } | { kind: "icon"; Icon: Icon };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Exact matches on the normalised name ("AWS S3" → "awss3"). */
const exact: Record<string, TechVisual> = {
  python: { kind: "logo", slug: "python" },
  pyspark: { kind: "logo", slug: "apachespark" },
  spark: { kind: "logo", slug: "apachespark" },
  apachespark: { kind: "logo", slug: "apachespark" },
  snowflake: { kind: "logo", slug: "snowflake" },
  databricks: { kind: "logo", slug: "databricks" },
  hadoop: { kind: "logo", slug: "apachehadoop" },
  apachehadoop: { kind: "logo", slug: "apachehadoop" },
  sql: { kind: "icon", Icon: DatabaseIcon },
  aws: { kind: "icon", Icon: CloudIcon },
  s3: { kind: "icon", Icon: BucketIcon },
  awss3: { kind: "icon", Icon: BucketIcon },
  glue: { kind: "icon", Icon: WorkflowIcon },
  awsglue: { kind: "icon", Icon: WorkflowIcon },
  lambda: { kind: "icon", Icon: LambdaIcon },
  awslambda: { kind: "icon", Icon: LambdaIcon },
  redshift: { kind: "icon", Icon: WarehouseIcon },
  cloudwatch: { kind: "icon", Icon: ActivityIcon },
  eventbridge: { kind: "icon", Icon: FlowIcon },
  amazoneventbridge: { kind: "icon", Icon: FlowIcon },
  deltalake: { kind: "icon", Icon: WavesIcon },
};

/** Keyword fallbacks for free-form skills like "Data Quality & Validation". */
const keywords: [RegExp, Icon][] = [
  [/monitor|observ/, ActivityIcon],
  [/etl|elt|pipeline/, FlowIcon],
  [/model|schema/, SchemaIcon],
  [/warehous/, WarehouseIcon],
  [/lake/, WavesIcon],
  [/quality|validat|test/, ShieldCheckIcon],
  [/sql|database|postgres|mysql/, DatabaseIcon],
  [/cloud|aws|azure|gcp/, CloudIcon],
];

/** Brand logo when one is bundled, otherwise a fitting generic icon. */
export function techVisual(name: string): TechVisual {
  const n = norm(name);
  if (exact[n]) return exact[n];
  const hit = keywords.find(([re]) => re.test(n));
  return { kind: "icon", Icon: hit ? hit[1] : CubeIcon };
}

/** Icon for a skill-group heading, by category name. */
export function categoryIcon(category: string): Icon {
  const n = norm(category);
  if (/lang|code|program/.test(n)) return CodeIcon;
  if (/platform|data|database|storage/.test(n)) return DatabaseIcon;
  if (/aws|cloud|azure|gcp/.test(n)) return CloudIcon;
  if (/practice|method|concept/.test(n)) return FlowIcon;
  return LayersIcon;
}
