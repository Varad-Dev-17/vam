export const PRODUCTS = [
  {
    id: 'compute',
    index: '01',
    name: 'Cloud Architecture & Migration',
    description: 'Design landing zones and migrate production workloads onto AWS, Azure, and GCP.',
    spec: 'EC2, Azure VMs, Compute Engine',
    featured: true,
    span: 'lg:col-span-7',
  },
  {
    id: 'storage',
    index: '02',
    name: 'Storage & Data Pipelines',
    description: 'Configure durable object storage, lifecycle policies, and cross-region backups.',
    spec: 'Amazon S3, Azure Blob, Cloud Storage',
    featured: true,
    span: 'lg:col-span-5',
  },
  {
    id: 'edge',
    index: '03',
    name: 'Edge & CDN Delivery',
    description: 'Accelerate global traffic with edge caching, DNS routing, and failover.',
    spec: 'Cloudflare, CloudFront, Azure Front Door',
    featured: false,
    span: 'lg:col-span-4',
  },
  {
    id: 'database',
    index: '04',
    name: 'Managed Databases',
    description: 'Provision, tune, and replicate relational and in-memory data stores.',
    spec: 'Amazon RDS, Cloud SQL, Azure SQL, Redis',
    featured: false,
    span: 'lg:col-span-4',
  },
  {
    id: 'containers',
    index: '05',
    name: 'Kubernetes & Containers',
    description: 'Operate managed clusters with GitOps delivery and zero-downtime rollouts.',
    spec: 'EKS, AKS, GKE, ECS',
    featured: false,
    span: 'lg:col-span-4',
  },
  {
    id: 'shield',
    index: '06',
    name: 'Cloud Security & IAM',
    description: 'Harden identity policies, WAF rules, and private network boundaries.',
    spec: 'IAM, KMS, DDoS mitigation',
    featured: false,
    span: 'lg:col-span-4',
  },
  {
    id: 'monitor',
    index: '07',
    name: 'Observability & SRE',
    description: 'Centralize metrics, structured logs, and on-call alerting across clouds.',
    spec: 'Datadog, Prometheus, OpenTelemetry',
    featured: false,
    span: 'lg:col-span-4',
  },
  {
    id: 'network',
    index: '08',
    name: 'Hybrid & Multi-Cloud Mesh',
    description: 'Connect VPCs, VNets, and on-premise data centers over encrypted links.',
    spec: 'Transit Gateway, Direct Connect, WireGuard',
    featured: true,
    span: 'lg:col-span-4',
  },
];

export const PLATFORM_LAYERS = [
  {
    id: 'application',
    code: 'L4',
    name: 'APPLICATION',
    detail: 'CI/CD pipelines, containers, and edge delivery',
  },
  {
    id: 'compute',
    code: 'L3',
    name: 'ORCHESTRATION',
    detail: 'Kubernetes, Terraform, and serverless runtimes',
  },
  {
    id: 'network',
    code: 'L2',
    name: 'SECURITY & MESH',
    detail: 'IAM, VPC peering, and zero-trust networking',
  },
  {
    id: 'global',
    code: 'L1',
    name: 'CLOUD PROVIDERS',
    detail: 'AWS, Microsoft Azure, Google Cloud, and bare metal',
  },
];

export const DEV_WORKFLOW = [
  {
    index: '01',
    title: 'AUDIT',
    description: 'Assess existing workloads, cloud spend, and reliability gaps.',
  },
  {
    index: '02',
    title: 'ARCHITECT',
    description: 'Design resilient topologies on AWS, Azure, or GCP.',
  },
  {
    index: '03',
    title: 'AUTOMATE',
    description: 'Codify infrastructure with Terraform, Pulumi, and GitOps.',
  },
  {
    index: '04',
    title: 'OPERATE',
    description: '24/7 monitoring, patching, and incident response.',
  },
];

export const NETWORK_REGIONS = [
  { code: 'us-east-1', city: 'Virginia (AWS / Azure)', coords: '39.04° N, 77.48° W', latency: '11ms', x: 26, y: 38 },
  { code: 'us-west-1', city: 'California (GCP / AWS)', coords: '37.77° N, 122.41° W', latency: '14ms', x: 15, y: 40 },
  { code: 'sa-east-1', city: 'São Paulo (AWS / GCP)', coords: '23.55° S, 46.63° W', latency: '21ms', x: 34, y: 72 },
  { code: 'eu-west-2', city: 'London (Azure / AWS)', coords: '51.50° N, 0.12° W', latency: '9ms', x: 48, y: 30 },
  { code: 'eu-central-1', city: 'Frankfurt (AWS / GCP)', coords: '50.11° N, 8.68° E', latency: '10ms', x: 52, y: 32 },
  { code: 'ap-southeast-1', city: 'Singapore (AWS / Azure)', coords: '1.35° N, 103.81° E', latency: '16ms', x: 77, y: 58 },
  { code: 'ap-northeast-1', city: 'Tokyo (GCP / AWS)', coords: '35.67° N, 139.65° E', latency: '12ms', x: 85, y: 39 },
  { code: 'ap-southeast-2', city: 'Sydney (Azure / AWS)', coords: '33.86° S, 151.20° E', latency: '19ms', x: 88, y: 76 },
];

export const SECURITY_CAPABILITIES = [
  {
    id: 'isolation',
    title: 'VPC & VNet isolation',
    description: 'Workloads run inside segmented cloud networks with strict ingress and egress rules.',
  },
  {
    id: 'encryption',
    title: 'Encrypted connections',
    description: 'TLS 1.3 terminates at the edge while WireGuard and IPSec encrypt cross-cloud traffic.',
  },
  {
    id: 'access',
    title: 'IAM & least privilege',
    description: 'Role-based permissions across AWS IAM, Azure Entra ID, and GCP IAM with short-lived tokens.',
  },
  {
    id: 'monitoring',
    title: 'Continuous telemetry',
    description: 'Centralized audit logs, runtime alerts, and anomaly detection across every provider.',
  },
  {
    id: 'protection',
    title: 'Edge & WAF protection',
    description: 'L3, L4, and L7 traffic scrubbing absorbs volumetric floods before they reach origin.',
  },
  {
    id: 'private',
    title: 'Private connectivity',
    description: 'PrivateLink, Direct Connect, and ExpressRoute keep databases off the public internet.',
  },
];
