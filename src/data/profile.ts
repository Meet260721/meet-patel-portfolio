import type { Profile } from "./types";

export type * from "./types";

/**
 * All personal data for the site. Edit this file to update the portfolio.
 * Source: LinkedIn profile export (docs/linkedin.pdf, not committed).
 */
export const profile: Profile = {
  name: "Meet Patel",
  title: "Data Engineer",
  tagline:
    "I build scalable data pipelines and cloud data platforms that turn complex data into reliable, analytics-ready datasets.",
  location: "New York City Metropolitan Area",
  availability: {
    status: "Open to new roles",
    roles: ["Data Engineer"],
  },
  photo: "/images/profile.webp",

  summary: [
    "Data Engineer with 3+ years of experience delivering scalable data pipelines, ETL/ELT workflows, and cloud solutions using Python, SQL, AWS, Snowflake, Databricks, and Hadoop.",
    "I build high-performance data processing and warehousing solutions that transform complex data into reliable, analytics-ready datasets, enabling faster reporting and data-driven business decisions.",
  ],

  highlights: [
    { value: "~40%", label: "faster warehouse queries" },
    { value: "~30%", label: "shorter pipeline runtimes" },
    { value: "~20%", label: "fewer pipeline failures" },
  ],

  email: "mptl2607@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/meetpatel369",
    github: "https://github.com/Meet260721",
  },

  experience: [
    {
      company: "Teresa Pharma LLC",
      role: "Data Engineer",
      start: "2024-06",
      end: null,
      location: "New York, United States",
      bullets: [
        "Developed and optimized Snowflake data warehouse solutions using dimensional modeling and advanced SQL transformations, improving query performance by ~40% across analytical and reporting workloads.",
        "Built and maintained scalable ETL/ELT pipelines using Python, SQL, Databricks, and AWS, integrating multiple enterprise data sources and reducing end-to-end processing time by ~30% for analytics and business reporting.",
        "Automated data-quality validation, pipeline monitoring, and error handling while optimizing complex SQL workloads, reducing pipeline failures by ~20%.",
        "Designed cloud-native data workflows using AWS S3, Glue, Lambda, Redshift, and CloudWatch for automated ingestion, transformation, storage, and monitoring.",
        "Integrated Databricks, Snowflake, and AWS S3 into seamless end-to-end workflows from raw ingestion to curated warehouse datasets, accelerating data availability for business intelligence.",
        "Leveraged Databricks and PySpark to cleanse, transform, and validate large-scale datasets, delivering optimized, high-quality pipelines for reliable downstream analytics.",
        "Managed Hadoop-based distributed processing workflows for high-volume datasets, enabling scalable batch processing and efficient transformation of complex enterprise data.",
      ],
      tech: ["Python", "SQL", "PySpark", "Databricks", "Snowflake", "Hadoop", "AWS"],
    },
    {
      company: "Squartic",
      role: "Data Engineer",
      start: "2023-11",
      end: "2024-06",
      bullets: [
        "Developed Python and SQL batch pipelines for high-volume data ingestion, reducing manual data preparation by ~25% and improving reporting availability.",
        "Created and maintained Snowflake fact and dimension tables, writing SQL transformations and validation queries for consistent, analytics-ready reporting datasets.",
        "Implemented incremental data loading and data-quality checks to avoid unnecessary reprocessing, catch missing or duplicate records, and keep source and target systems consistent.",
        "Contributed to an AWS S3-based data lake, organizing raw and processed data layers with AWS Glue.",
        "Built and enhanced Hadoop-based batch processing workflows to transform large datasets, delivering cleaner, structured data for downstream analytics.",
        "Collaborated with senior data engineers and analysts on data requirements, SQL enhancements, testing, and production pipeline maintenance.",
      ],
      tech: ["Python", "SQL", "Hadoop", "AWS S3", "AWS Glue", "Snowflake"],
    },
  ],

  // The section stays hidden while this list is empty.
  projects: [
    {
      title: "CFPB Consumer Complaints Lakehouse",
      description:
        "An automated lakehouse that ingests the CFPB's public consumer complaint data every day and serves analytics-ready tables to a Databricks SQL dashboard, using a Bronze, Silver and Gold medallion design on Delta Lake.",
      highlights: [
        "Processes more than 17 million complaint records, with daily incremental loads instead of full reprocessing.",
        "Daily pipeline: EventBridge triggers AWS Lambda to pull the previous day's complaints from the CFPB API into date-partitioned S3, then a Databricks Workflow merges them through Bronze, Silver and Gold.",
        "Idempotent Delta Lake MERGE on complaint_id, so reruns never create duplicates.",
        "Data-quality gates: ingestion fails before writing if record counts don't match the API, plus date, schema and duplicate checks.",
        "No stored AWS keys: IAM roles with Unity Catalog storage credentials and external locations, least-privilege S3 access.",
      ],
      tech: ["Python", "PySpark", "SQL", "Databricks", "Delta Lake", "Unity Catalog", "AWS Lambda", "AWS S3", "EventBridge"],
      repo: "https://github.com/Meet260721/cfpb-complaints-lakehouse",
    },
  ],

  skills: [
    { category: "Languages", items: ["Python", "SQL", "PySpark"] },
    { category: "Data Platforms", items: ["Snowflake", "Databricks", "Hadoop"] },
    {
      category: "AWS",
      items: ["S3", "Glue", "Lambda", "Redshift", "CloudWatch"],
    },
    {
      category: "Practices",
      items: [
        "ETL / ELT",
        "Dimensional Data Modeling",
        "Data Warehousing",
        "Data Lakes",
        "Data Quality & Validation",
        "Pipeline Monitoring",
      ],
    },
  ],

  education: [
    {
      school: "New York Institute of Technology",
      degree: "Master's degree",
      field: "Computer Science",
      start: "2021-09",
      end: "2023-05",
    },
    {
      school: "Sardar Vallabhbhai Patel Institute of Technology, Vasad",
      degree: "Bachelor of Engineering (BE)",
      field: "Information Technology",
      start: "2017-09",
      end: "2021-07",
    },
  ],

  certifications: [],

  // Education stays on the résumé page and in the assistant, not on the home page.
  hiddenSections: ["education"],

  seo: {
    title: "Meet Patel — Data Engineer",
    description:
      "Meet Patel is a New York–based Data Engineer with 3+ years of experience building ETL/ELT pipelines and cloud data platforms on Snowflake, Databricks, and AWS.",
    keywords: [
      "Meet Patel",
      "Data Engineer",
      "ETL",
      "Snowflake",
      "Databricks",
      "AWS",
      "Python",
      "SQL",
      "New York",
    ],
  },
};
