import React from 'react'
import {
    Cloud, Terminal, Activity, Play, List, BookOpen,
    Shield, Box, Eye, Lock, CheckCircle, AlertTriangle,
    Settings, Zap, ShieldAlert, FlaskConical, LifeBuoy
} from 'lucide-react'
import { interactiveExercises } from './exerciseData'

export const moduleData = [
    {
        id: 1,
        title: 'DevOps Fundamentals',
        icon: <Cloud />,
        narration: "Hey there! Welcome to the start of your AWS DevOps journey. DevOps is the sledgehammer that breaks the wall down between Dev and Ops. It's not just about tools; it’s a culture of shared responsibility.",
        techNarrative: "Technical Deep Dive: DevOps on AWS follows the CALMS framework. We prioritize Automation to minimize human error and Measurement to drive feedback loops. On AWS, this translates to the Shared Responsibility Model—where AWS manages the 'Security OF the Cloud' while you handle 'Security IN the Cloud' through automation and policy-driven infrastructure.",
        simulation: {
            title: "The AWS Service Map",
            description: "Interactive visualization of the AWS DevOps ecosystem flow.",
            steps: [
                { label: "Creation Zone", detail: "CodeCommit & Cloud9 - Where your code begins its journey as a Git repository." },
                { label: "Factory Zone", detail: "CodeBuild - Ephemeral Docker environments compile and unit-test your software." },
                { label: "Shipping Zone", detail: "CodeDeploy - Managed deployment agents install and shift traffic to your instances." },
                { label: "Orchestrator", detail: "CodePipeline - The event-driven 'glue' that coordinates stages in sequence." },
                { label: "Health Scan", detail: "CloudWatch - Collecting metrics and logs to provide instant feedback loops." },
                { label: "Safety Gate", detail: "IAM & Security Hub - Ensuring least privilege access throughout the cycle." }
            ]
        },
        exercise: {
            title: "Navigating the Dashboard",
            steps: [
                "Search for 'Developer Tools' in the AWS Console.",
                "Pin CodePipeline to your sidebar for quick access.",
                "Explore the integrated nature of the AWS DevOps family."
            ]
        }
    },
    {
        id: 2,
        title: 'Source Control (SCM)',
        icon: <Terminal />,
        narration: "Source Control is our time machine. AWS CodeCommit is a secure, managed Git service that keeps your code safe and your team in sync.",
        techNarrative: "SCM Internals: CodeCommit leverages Git's content-addressable filesystem where commits are snapshots of state. Technically, every push involves Git Blobs and Trees being stored in highly-available S3 backends, encrypted at rest via KMS. Advanced workflows like Trunk-based development require strict PR approvals and automated lint-checks before merging to the production branch.",
        simulation: {
            title: "The Branching Tree",
            description: "Visualizing Git workflows and conflict resolution.",
            steps: [
                { label: "Master Trunk", detail: "The golden source of truth, protected by IAM policies." },
                { label: "Feature Sprout", detail: "Isolated development branch for new capabilities." },
                { label: "Peer Review", detail: "CodeCommit Pull Requests allow for deep diff analysis." },
                { label: "KMS Shield", detail: "Automatic encryption of your source code at rest." },
                { label: "Trigger Link", detail: "CloudWatch Events detect pushes to start the pipeline." },
                { label: "Merge Bloom", detail: "Integrating verified code back into the main trunk safely." }
            ]
        },
        exercise: {
            title: "Your First Repository",
            steps: [
                "Create a repo named 'MyAwesomeApp' in CodeCommit.",
                "Clone the repo using HTTPS credentials.",
                "Commit your first README.md file to the cloud."
            ]
        }
    },
    {
        id: 3,
        title: 'Continuous Integration',
        icon: <Activity />,
        narration: "Continuous Integration is about neutral ground. CodeBuild spins up a laboratory to test every change, ensuring quality before anything moves forward.",
        techNarrative: "CI Mechanics: AWS CodeBuild orchestrates ephemeral Docker containers to execute your buildspec.yml. The 'install' phase handles runtime setup, while 'build' executes unit tests. For performance, we utilize S3-backed artifact caching and VPC-hosting to allow the build containers to access private resources like RDS or internal APIs without traversing the public internet.",
        simulation: {
            title: "The Build Factory",
            description: "How raw code transforms into a verified artifact.",
            steps: [
                { label: "Environment", detail: "Booting a fresh Linux/Windows container with your tools." },
                { label: "Install Phase", detail: "Pulling dependencies from private VPC endpoints or S3." },
                { label: "Build Phase", detail: "Compiling source and running mission-critical unit tests." },
                { label: "Security Scan", detail: "Analyzing code for vulnerabilities or leaked secrets." },
                { label: "Artifact Zip", detail: "Packaging the binaries and AppSpec into a versioned bundle." },
                { label: "Cloud Storage", detail: "Transferring the artifact to a locked S3 bucket for deployment." }
            ]
        },
        exercise: {
            title: "Creating a Buildspec",
            steps: [
                "Write a buildspec.yml with an 'echo' build phase.",
                "Connect a CodeBuild project to your repository.",
                "Trigger your first automated build and watch the logs."
            ]
        }
    },
    {
        id: 4,
        title: 'Continuous Delivery',
        icon: <Play />,
        narration: "Your code is built and ready. Now comes the moment of truth: pushing it to your users. CodeDeploy turns this 'event' into a controlled, safe process.",
        techNarrative: "CD Deployment Logic: CodeDeploy handles traffic shifting using AppSpec.yml hooks. During a 'Linear' or 'Canary' deployment, it monitors traffic through a Load Balancer Target Group. If a 'BeforeAllowTraffic' hook fails, the deployment halts. Blue-Green strategies on ECS/Lambda utilize the 'swap-traffic' action to instantly flip visibility between task sets once health checks pass.",
        simulation: {
            title: "The Deployment Dial",
            description: "Visualizing strategies like Blue-Green and Canary.",
            steps: [
                { label: "In-Place", detail: "Updating existing instances behind a Load Balancer." },
                { label: "Blue-Green", detail: "Scaling a new 'Green' fleet and health-checking it." },
                { label: "Traffic Shift", detail: "Using Route 53 or ALB to swing users to the Green fleet." },
                { label: "Hook Check", detail: "Executing scripts like AfterInstall to verify the app." },
                { label: "Canary Slice", detail: "Exposing 10% of users to test for hidden regression." },
                { label: "Safety Stop", detail: "Immediate halt of deployment if error metrics spike." }
            ]
        },
        exercise: {
            title: "Configuring AppSpec",
            steps: [
                "Create an appspec.yml file in your repository.",
                "Define deployment 'hooks' like BeforeInstall.",
                "Set up a Deployment Group in the CodeDeploy Console."
            ]
        }
    },
    {
        id: 5,
        title: 'Pipeline Orchestration',
        icon: <List />,
        narration: "Who keeps the musicians in sync? That’s CodePipeline. It's the conductor that ensures every stage happens in the right order automatically.",
        techNarrative: "Pipeline Flow Control: CodePipeline is an event-driven orchestrator. Actions are executed in 'Stages', where transition gates allow for manual approvals or automated quality gates. Technically, stages can execute in parallel to speed up feedback, and cross-region actions allow for global application availability by pushing artifacts to S3 buckets in multiple target regions simultaneously.",
        simulation: {
            title: "The Chain Reaction",
            description: "An end-to-end automated flow from push to production.",
            steps: [
                { label: "Source Action", detail: "Polling SCM for changes to start the automation." },
                { label: "Input/Output", detail: "Passing zip-files (artifacts) between stages via S3." },
                { label: "Parallel Test", detail: "Running multiple tests at once to save time." },
                { label: "Manual Gate", detail: "Pausing for a lead engineer to click 'Approve'." },
                { label: "Cross-Region", detail: "Deploying the app to different continents simultaneously." },
                { label: "Complete Flow", detail: "The green light signifying code is now live and stable." }
            ]
        },
        exercise: {
            title: "Building the Master Pipeline",
            steps: [
                "Connect your Source, Build, and Deploy stages in CodePipeline.",
                "Add a manual approval stage before the final deployment.",
                "Watch your code flow from commit to live URL."
            ]
        }
    },
    {
        id: 6,
        title: 'Infrastructure as Code',
        icon: <BookOpen />,
        narration: "Instead of 'building' a server, we 'write' a server. IaC lets us describe our entire data center in a text file that anyone can repeat.",
        techNarrative: "IaC Principles: Infrastructure as Code on AWS is primarily driven by the 'Declarative' model (CloudFormation) or the 'Imperative' model (CDK). CloudFormation manages a 'Stack' state and performs 'Drift Detection' to ensure real resources match the template. Terraform offers multi-cloud flexibility, utilizing a state file often stored in S3 with DynamoDB locking to prevent concurrent modification.",
        simulation: {
            title: "The Blueprint Canvas",
            description: "Comparing CloudFormation, CDK, and Terraform.",
            steps: [
                { label: "Template Design", detail: "Defining a VPC, Subnets, and IGW in a JSON/YAML file." },
                { label: "Stack Creation", detail: "Sending the blueprint to the CloudFormation engine." },
                { label: "Graph Engine", detail: "AWS builds the 'Dependency Graph' to build in order." },
                { label: "Cloud Control", detail: "Provisioning the real hardware using AWS APIs." },
                { label: "Drift Detect", detail: "Scanning to find manual changes that broke the code." },
                { label: "CDK Synthesis", detail: "Turning Python/TS code into CFN templates on the fly." }
            ]
        },
        exercise: {
            title: "Your First Stack",
            steps: [
                "Write a 3-line YAML file to define an S3 bucket.",
                "Upload it to AWS CloudFormation.",
                "Observe the resources being built in the Events tab."
            ]
        }
    },
    {
        id: 7,
        title: 'Config Management',
        icon: <Settings />,
        narration: "Separating your code from your config. Your app shouldn't own the keys; it should just borrow them from the vault.",
        techNarrative: "Externalized Configuration: AWS Systems Manager Parameter Store and Secrets Manager provide hierarchal storage for application settings. Technical implementation involves utilizing 'Parameter Overrides' and 'Secret Rotation'—where a Lambda function automatically updates database credentials without user intervention, ensuring that leaked keys have a very short shelf-life.",
        simulation: {
            title: "The Keyless Dashboard",
            description: "Managing parameters and secret rotation.",
            steps: [
                { label: "Param Search", detail: "App requests settings like /prod/db/url via SSD SDK." },
                { label: "Secret Vault", detail: "Encrypted storage for high-value API keys or passwords." },
                { label: "Decryption", detail: "IAM allows the app to use KMS keys to unlock secrets." },
                { label: "Rotation Bot", detail: "Lambda resets the DB password automatically every 30 days." },
                { label: "Version Lock", detail: "Tracking every change to your config over time." },
                { label: "Agent Config", detail: "SSM Distributor pushing software patches to EC2s." }
            ]
        },
        exercise: {
            title: "Storing a Parameter",
            steps: [
                "Save a DB_URL in Systems Manager Parameter Store.",
                "Create a secret for an API key in Secrets Manager.",
                "Change a parameter version and observe the history."
            ]
        }
    },
    {
        id: 8,
        title: 'Containerization',
        icon: <Box />,
        narration: "If it fits in the box, it runs anywhere! Containers are the shipping containers of the software revolution.",
        techNarrative: "Container Orchestration: Amazon ECS and EKS handle the heavy lifting of container lifecycles. Technically, ECS Task Definitions define the CPU/RAM requirements and security roles (IAM) for your container. Fargate abstracts the underlying EC2 instances, allowing you to run containers serverlessly, while Service Discovery via AWS Cloud Map ensures your microservices can communicate reliably within a cluster.",
        simulation: {
            title: "The Container Crane",
            description: "Managing images and orchestrating clusters.",
            steps: [
                { label: "Docker Build", detail: "Packaging the app and OS into a portable image." },
                { label: "ECR Push", detail: "Storing versioned images in a private AWS registry." },
                { label: "Task Def", detail: "Writing the CPU, RAM and Port mapping instructions." },
                { label: "Fargate Spin", detail: "Running the box without managing any servers." },
                { label: "Service Map", detail: "Linking containers via Route53 Cloud Map discovery." },
                { label: "EKS Control", detail: "Using Kubernetes to manage massive microservices." }
            ]
        },
        exercise: {
            title: "The Docker Push",
            steps: [
                "Build a simple Dockerfile in your terminal.",
                "Push your image to an ECR repository.",
                "Run your first container instance using Fargate."
            ]
        }
    },
    {
        id: 9,
        title: 'Observability',
        icon: <Eye />,
        narration: "You're flying blind without monitoring. CloudWatch is your dashboard, and X-Ray is the medical scan for your requests.",
        techNarrative: "Observability Pillars: Monitoring on AWS is built on Metrics, Logs, and Traces. CloudWatch Logs Insights allows for high-speed structured querying of application logs. X-Ray performs 'Sub-segment' tracing to identify latency in downstream services like DynamoDB or external APIs. CloudWatch Alarms can trigger Auto Scaling or Lambda-based remediation if site health degrades.",
        simulation: {
            title: "The Health Dashboard",
            description: "Metrics, Alarms, and Request Tracing.",
            steps: [
                { label: "Metric Stream", detail: "Collecting 1-minute data on CPU, RAM and Errors." },
                { label: "Log Filter", detail: "Searching millions of lines for 'ERROR' in milliseconds." },
                { label: "Trace Map", detail: "X-Ray showing exactly where a slow request got stuck." },
                { label: "Alarm Siren", detail: "Triggering an SNS text message when threshold is met." },
                { label: "Scale Action", detail: "Auto Scaling adds servers to handle a traffic spike." },
                { label: "Trail Audit", detail: "CloudTrail logging who accessed the system and when." }
            ]
        },
        exercise: {
            title: "Creating a Log Group",
            steps: [
                "Set up a Log Group in CloudWatch for your application.",
                "Create a Billing Alarm to prevent budget surprises.",
                "Enable a CloudTrail to audit account activity."
            ]
        }
    },
    {
        id: 10,
        title: 'Security (DevSecOps)',
        icon: <Shield />,
        narration: "Security isn't a gate at the end; it's the armor we build as we go. DevSecOps is about baked-in safety.",
        techNarrative: "DevSecOps Integration: Security is automated through IAM Policy Evaluation and STS (Security Token Service). Technically, we enforce 'Least Privilege' by using specific IAM Roles for EC2/ECS tasks instead of long-lived access keys. Security Hub centralizes findings from AWS GuardDuty and Inspector, triggering automated EventBridge actions to isolate compromised resources in milliseconds.",
        simulation: {
            title: "The Permission Shield",
            description: "IAM roles and automated compliance scans.",
            steps: [
                { label: "IAM Role", detail: "Giving the app temporary credentials, never fixed keys." },
                { label: "Policy Guard", detail: "Writing strict 'Deny All' rules with surgical 'Allows'." },
                { label: "Secrets Scan", detail: "Finding API keys accidentally left in the code repo." },
                { label: "Hub Command", detail: "Security Hub gathering alerts from the whole account." },
                { label: "Auto-Fix", detail: "Lambda closing an open S3 bucket in milliseconds." },
                { label: "WAF Shield", detail: "Blocking SQL injection and bot attacks at the web tier." }
            ]
        },
        exercise: {
            title: "Identity Audit",
            steps: [
                "Generate an IAM Credential Report for your account.",
                "Enable Security Hub and check your security score.",
                "Create a policy that allows Read-Only access."
            ]
        }
    },
    {
        id: 11,
        title: 'Testing Strategies',
        icon: <Zap />,
        narration: "Tests are quality filters. We catch big rocks early so the water is pure by the time it reaches the user.",
        techNarrative: "Automated Testing Cycles: We categorized testing into Unit, Integration, and System phases. During the 'Verify' stage of a pipeline, CodeBuild executes unit tests against mocked environments. For Integration testing, we often spin up ephemeral AWS resources using CDK tokens, ensuring the code can talk to actual AWS APIs before being promoted to higher environments.",
        simulation: {
            title: "The Testing Sieve",
            description: "Unit, Integration, and End-to-End checks.",
            steps: [
                { label: "Unit Lab", detail: "Testing small functions in isolation for speed." },
                { label: "Mocking", detail: "Faking the database to test the code without cost." },
                { label: "Integration", detail: "Testing if the DB and API talk correctly on AWS." },
                { label: "Load Test", detail: "Slamming the app with 10k users to find the break point." },
                { label: "Simulated User", detail: "Browser-tests (E2E) to make sure buttons work." },
                { label: "Failure Test", detail: "Intentionally killing a server to see if it recovers." }
            ]
        },
        exercise: {
            title: "Buildspec Testing",
            steps: [
                "Add a 'pre_build' phase to your buildspec.yml.",
                "Include unit test commands (e.g., pytest).",
                "Observe the pipeline failing when tests don't pass."
            ]
        }
    },
    {
        id: 12,
        title: 'Incident & Rollback',
        icon: <LifeBuoy />,
        narration: "In DevOps, we prioritize the Emergency Brake. When the dashboard goes red, we revert first and fix later.",
        techNarrative: "Resilience Engineering: Automated rollbacks are the ultimate safety net. CodeDeploy monitors CloudWatch Alarms for '5XX' error spikes. If an alarm breaches, it automatically stops the current deployment and re-shifts traffic to the previous healthy task set. This recovery happens without human intervention, maintaining service availability while engineers perform a post-incident analysis (SSM Incident Manager).",
        simulation: {
            title: "The Rollback Rescue",
            description: "Automated recovery from deployment failures.",
            steps: [
                { label: "Error Spike", detail: "Detecting 5% of users getting errors via CloudWatch." },
                { label: "Alarm Trigger", detail: "Status shifts from OK to ALARM in real-time." },
                { label: "Stop Push", detail: "CodePipeline instantly halts all further movement." },
                { label: "Traffic Swap", detail: "The Load Balancer shifts users back to the old version." },
                { label: "Recovered", detail: "Site returns to 100% health in under 60 seconds." },
                { label: "Post-Mortem", detail: "Using Incident Manager to find out what went wrong." }
            ]
        },
        exercise: {
            title: "The Emergency Brake",
            steps: [
                "Configure 'Rollback on Alarm' in CodeDeploy.",
                "Intentionally deploy a broken version of your app.",
                "Watch the system automatically save itself."
            ]
        }
    }
];
