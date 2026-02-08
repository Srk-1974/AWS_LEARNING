// Interactive exercise definitions for all modules
export const interactiveExercises = {
    module1: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Explore the AWS DevOps ecosystem flow. Run the simulation to trace code from commit to monitoring.',
                simulationSteps: [
                    '✓ Developer pushes code to CodeCommit',
                    '✓ CodePipeline triggers on CloudWatch Event',
                    '✓ CodeBuild pulls source and runs Unit Tests',
                    '✓ CodeBuild uploads ZIP to S3 Artifact Store',
                    '✓ CodeDeploy retrieves ZIP and installs on EC2',
                    '✓ CloudWatch Agent sends metrics to Dashboard'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Define a shared responsibility mapping. Identify the "Customer" responsibility for OS Patching in EC2.',
                filename: 'responsibility.json',
                placeholder: '{\n  "service": "EC2",\n  "owner": "???"\n}',
                validation: (input) => input.toLowerCase().includes('customer'),
                hint: 'In IaaS (EC2), the customer is responsible for the Guest OS patching.'
            },
            {
                type: 'simulation',
                instruction: 'Explore AWS CLI. Simulate a call to list all CodePipeline pipelines in the us-east-1 region.',
                simulationSteps: [
                    '✓ aws codepipeline list-pipelines --region us-east-1',
                    '✓ AWS API responds with JSON array',
                    '✓ Found: "MasterPipeline-v1"',
                    '✓ Found: "StagingPipeline-v1"'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "Your team wants to implement DevOps to increase release velocity. Which AWS framework should you prioritize first?",
                    options: [
                        "The Well-Architected Framework",
                        "The CALMS Framework (Culture, Automation, Lean, Measurement, Sharing)",
                        "The OSI Model",
                        "The Waterfall Methodology"
                    ],
                    correctAnswer: 1,
                    explanation: "CALMS is the foundational framework for DevOps. It emphasizes that tools (Automation) are only one part—Culture and Sharing are equally critical for success."
                },
                {
                    id: 2,
                    question: "Under the AWS Shared Responsibility Model, which of the following is the customer's responsibility?",
                    options: [
                        "Physical security of the data centers",
                        "Patching the underlying virtualization software",
                        "Configuration of IAM policies and data encryption",
                        "Maintenance of the hardware running CodeCommit"
                    ],
                    correctAnswer: 2,
                    explanation: "AWS handles security 'OF' the cloud (hardware, region infrastructure), while the customer handles security 'IN' the cloud (IAM, data, network config)."
                },
                {
                    id: 3,
                    question: "Which service acts as the 'central nervous system' that coordinates Source, Build, and Deploy stages?",
                    options: [
                        "AWS CodeBuild",
                        "AWS CodeDeploy",
                        "AWS CodePipeline",
                        "AWS CodeCommit"
                    ],
                    correctAnswer: 2,
                    explanation: "AWS CodePipeline is a continuous delivery service that automates the release pipelines for fast and reliable application and infrastructure updates."
                }
            ]
        }
    },
    module2: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Create a semantic commit message for a security fix in the login controller.',
                filename: 'commit-message.txt',
                placeholder: 'Example: fix: resolve sql injection in login',
                validation: (input) => {
                    const pattern = /^fix:\s+.{15,}$/;
                    return pattern.test(input.trim());
                },
                hint: 'Use "fix: description" (at least 15 characters)'
            },
            {
                type: 'simulation',
                instruction: 'Watch how Git branching works in a high-velocity team environment.',
                simulationSteps: [
                    '✓ git checkout -b feature/jwt-auth',
                    '✓ Local development and unit testing',
                    '✓ git push origin feature/jwt-auth',
                    '✓ CodeCommit Trigger: Automated PR Scan',
                    '✓ Manager Review and "Squash Render Merge"'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Create a .gitignore file to exclude "node_modules" and secret ".env" files.',
                filename: '.gitignore',
                placeholder: '# Add exclusions here',
                validation: (input) => input.includes('node_modules') && input.includes('.env'),
                hint: 'Include node_modules/ and .env on separate lines'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "A developer is unable to push code to a specific branch in CodeCommit. What is the most likely cause?",
                    options: [
                        "The repository is full",
                        "An IAM policy is explicitly denying 'PutFile' or 'GitPush' on that branch ARN",
                        "The developer hasn't installed Git locally",
                        "The repo needs to be rebooted"
                    ],
                    correctAnswer: 1,
                    explanation: "In AWS, access is governed by IAM. If a push fails despite correct credentials, it's usually a restrictive Identity Policy or a Resource-based policy on the repository."
                },
                {
                    id: 2,
                    question: "Which branching strategy is best suited for Continuous Integration to minimize merge conflicts?",
                    options: [
                        "GitFlow (Long-lived feature branches)",
                        "Trunk-based Development (Short-lived branches merged daily)",
                        "Environment-based branching",
                        "No branching (Everyone pushes to main directly)"
                    ],
                    correctAnswer: 1,
                    explanation: "Trunk-based development is a key DevOps practice. Developers merge small, frequent updates to a central 'trunk', which reduces the 'merge hell' associated with long-lived branches."
                },
                {
                    id: 3,
                    question: "How does AWS CodeCommit ensure your source code is secure at rest?",
                    options: [
                        "By storing it on encrypted floppy disks",
                        "By using AWS KMS (Key Management Service) for automatic encryption",
                        "By making the repository private by default",
                        "By disabling the 'download' button"
                    ],
                    correctAnswer: 1,
                    explanation: "AWS CodeCommit automatically encrypts your files at rest using AWS KMS, ensuring high security for your intellectual property."
                }
            ]
        }
    },
    module3: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Write a buildspec.yml that defines a custom "cache" for node_modules to speed up builds.',
                filename: 'buildspec.yml',
                placeholder: 'version: 0.2\nphases:\n  ...\ncache:\n  ...',
                validation: (input) => input.includes('cache') && input.includes('paths') && input.includes('node_modules'),
                hint: 'Add a "cache" section with "paths" for "node_modules/**/*"'
            },
            {
                type: 'simulation',
                instruction: 'Simulate a CodeBuild Batch job running parallel tests across 3 environments.',
                simulationSteps: [
                    '✓ Launching Batch build group',
                    '✓ Node-A: Running Chrome headless (E2E)',
                    '✓ Node-B: Running Jest (Unit)',
                    '✓ Node-C: Running SonarQube (Security SAST)',
                    '✓ Aggregating results to CloudWatch'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Add environment variables to your buildspec to use a dynamic "DOCKER_TAG" from the pipeline.',
                filename: 'buildspec.yml',
                placeholder: 'env:\n  variables:\n    ...',
                validation: (input) => input.includes('variables') && input.includes('DOCKER_TAG'),
                hint: 'In the "env" section, add a "variables" block with DOCKER_TAG.'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "Your build is failing during the 'install' phase because it cannot reach an external package registry. The CodeBuild project is in a private VPC. What is missing?",
                    options: [
                        "More CPU allocated to the build",
                        "A NAT Gateway or VPC Endpoint to allow outbound internet access",
                        "The buildspec.yml is missing a version number",
                        "The developer's laptop is offline"
                    ],
                    correctAnswer: 1,
                    explanation: "When CodeBuild runs inside a private VPC, it follows standard networking rules. To reach the public internet (for dependencies), the subnet must have a route to a NAT Gateway."
                },
                {
                    id: 2,
                    question: "Where should you store environment-specific secrets (like DB passwords) so they can be used during a CodeBuild run?",
                    options: [
                        "Hardcode them in the buildspec.yml file",
                        "Store them in the Git repository README",
                        "Reference them from AWS Secrets Manager or Parameter Store within the buildspec",
                        "Write them on a sticky note"
                    ],
                    correctAnswer: 2,
                    explanation: "Secrets should never be in source control. CodeBuild integrates natively with Secrets Manager and Systems Manager Parameter Store to fetch credentials securely at runtime."
                },
                {
                    id: 3,
                    question: "What is the purpose of the 'artifacts' section in a buildspec.yml?",
                    options: [
                        "To list the tools to install",
                        "To define which files should be saved and passed to the next stage (e.g., CodeDeploy)",
                        "To name the developers who wrote the code",
                        "To delete temporary files"
                    ],
                    correctAnswer: 1,
                    explanation: "The artifacts section tells CodeBuild which files (compiled binaries, config files) are important and need to be uploaded to S3 for use later in the internal pipeline."
                }
            ]
        }
    },
    module4: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Write an AppSpec hook for "AfterInstall" that runs a data migration script.',
                filename: 'appspec.yml',
                placeholder: 'hooks:\n  AfterInstall:\n    ...',
                validation: (input) => input.includes('AfterInstall') && input.includes('location') && input.includes('.sh'),
                hint: 'In hooks, map AfterInstall to a script location like scripts/migrate.sh'
            },
            {
                type: 'simulation',
                instruction: 'Run a Blue-Green ECS deployment with Linear traffic shifting (10% every minute).',
                simulationSteps: [
                    '✓ Registering Task Set: Green (v2)',
                    '✓ Creating Target Group: TG-Green',
                    '✓ Rerouting 10% traffic to TG-Green',
                    '✓ CloudWatch Metric Check: 0 Errors',
                    '✓ Rerouting additional 10%...',
                    '✓ Linear Shifting Complete: 100% on Green'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Define the "files" section to map your build output to "/var/www/html".',
                filename: 'appspec.yml',
                placeholder: 'files:\n  - source: ...\n    destination: ...',
                validation: (input) => input.includes('source') && input.includes('destination') && input.includes('/var/www/html'),
                hint: 'Source should be "/" and destination "/var/www/html"'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "A Blue-Green deployment failed. The 'Green' environment was provisioned, but traffic never shifted. Where should you check for errors?",
                    options: [
                        "CodeCommit branch names",
                        "CodeDeploy 'BeforeAllowTraffic' hook logs and Load Balancer health checks",
                        "The developer's email inbox",
                        "CloudFront cache settings"
                    ],
                    correctAnswer: 1,
                    explanation: "In Blue-Green deployments, traffic only shifts if the Green fleet passes health tests. The 'BeforeAllowTraffic' hook is commonly used to run final validation scripts before the flip."
                },
                {
                    id: 2,
                    question: "What is a 'Canary' deployment strategy?",
                    options: [
                        "Replacing all servers at precisely 5:00 AM",
                        "Gradually shifting a small percentage of traffic to the new version to monitor for errors",
                        "Sending code only to users with 'Canary' in their username",
                        "Deleting the old code before the new code is ready"
                    ],
                    correctAnswer: 1,
                    explanation: "A Canary deployment (named after miners using birds to detect gas) allows you to test the new version on a small subset of real users before committing to a full rollout."
                },
                {
                    id: 3,
                    question: "Which file is required by CodeDeploy to know where to install files and which lifecycle scripts to run?",
                    options: [
                        "buildspec.yml",
                        "package.json",
                        "appspec.yml",
                        "docker-compose.yml"
                    ],
                    correctAnswer: 2,
                    explanation: "The appspec.yml (Application Specification) is the unique file used by CodeDeploy to manage the deployment lifecycle on EC2, Lambda, or ECS."
                }
            ]
        }
    },
    module5: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Trace a Cross-Account Pipeline deployment.',
                simulationSteps: [
                    '✓ Account-A: Pipeline starts in Dev',
                    '✓ Account-A: Pipeline assumes Role-Prod in Account-B',
                    '✓ Account-B: S3 Artifact encrypted with Account-B KMS',
                    '✓ Account-B: CodeDeploy installs to Prod region',
                    '✓ Success: Centralized governance verified'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Simulate a Pipeline structure in JSON. Define a "Stage" with a manual "Approval" action.',
                filename: 'pipeline.json',
                placeholder: '{\n  "name": "Production",\n  "actions": [\n    ...\n  ]\n}',
                validation: (input) => input.includes('Approval') && input.includes('CustomData'),
                hint: 'In your action, set the type to "Approval" and include "CustomData" for the reviewer.'
            },
            {
                type: 'simulation',
                instruction: 'Execute an automated Rollback triggered by a CloudWatch Alarm during Stage 2.',
                simulationSteps: [
                    '✓ Stage 2: Deploying to Staging',
                    '✓ Alarm Raised: "High 4xx Error Rate"',
                    '✓ CodePipeline: Stopping Execution',
                    '✓ CodeDeploy: Triggering roll-back to v1.0.5',
                    '✓ Recovery Complete'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "Your pipeline is stuck at the 'Production' stage with a 'Pending Approval' status. How do you resume it?",
                    options: [
                        "Restart the whole pipeline",
                        "Wait for 24 hours for it to auto-pass",
                        "An authorized user must manually click 'Approve' in the CodePipeline console",
                        "Push more code to the repo"
                    ],
                    correctAnswer: 2,
                    explanation: "Manual Approvals are a safety mechanism in CodePipeline. They halt the execution until a human reviews the changes or logs and provides an explicit 'OK' to proceed."
                },
                {
                    id: 2,
                    question: "Can AWS CodePipeline integrate with 3rd-party tools like Jenkins or GitHub?",
                    options: [
                        "No, it only works with AWS tools",
                        "Yes, through custom actions or native integrations/webhooks",
                        "Only if you pay an extra 'interop' fee",
                        "Only via email notifications"
                    ],
                    correctAnswer: 1,
                    explanation: "CodePipeline is flexible. It has native integrations with GitHub, Bitbucket, and Jenkins, allowing you to build hybrid pipelines that span across different providers."
                },
                {
                    id: 3,
                    question: "What happens to the 'Artifacts' passed between stages in CodePipeline?",
                    options: [
                        "They are deleted after each stage",
                        "They are stored in a versioned S3 bucket called the 'Artifact Store'",
                        "They are printed out and filed in a cabinet",
                        "They are sent to the developer via Slack"
                    ],
                    correctAnswer: 1,
                    explanation: "CodePipeline uses an S3 bucket as an 'Artifact Store' to pass the output of one stage (e.g., CodeBuild zip) as the input to the next stage (e.g., CodeDeploy input)."
                }
            ]
        }
    },
    module6: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Write a CloudFormation Parameter to allow users to choose an Instance Type (t2.micro/t3.medium).',
                filename: 'template.yml',
                placeholder: 'Parameters:\n  InstanceType:\n    ...',
                validation: (input) => input.includes('AllowedValues') && input.includes('t2.micro') && input.includes('t3.medium'),
                hint: 'Use "AllowedValues" to list the two instance types.'
            },
            {
                type: 'simulation',
                instruction: 'Test CloudFormation Drift Detection on an EC2 instance modified manually.',
                simulationSteps: [
                    '✓ Manually changed Security Group via CLI',
                    '✓ Triggering "Detect Drift" on Stack-v1',
                    '✓ Drift Found: IN_SYNC -> MODIFIED',
                    '✓ View Details: Ingress Rule mismatch',
                    '✓ Running Stack Update to restore Sync'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Write a CDK Construct in TypeScript to create a new VPC with 2 public subnets.',
                filename: 'vpc-stack.ts',
                placeholder: 'new ec2.Vpc(this, "TheVPC", {\n  ...\n})',
                validation: (input) => input.includes('maxAzs') && input.includes('subnetConfiguration'),
                hint: 'Set maxAzs to 2 and define subnetConfiguration for Public subnets.'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "You need to see exactly what changes will happen before applying a CloudFormation update. What feature should you use?",
                    options: [
                        "Drift Detection",
                        "Change Sets",
                        "Stack Policies",
                        "Templates Designer"
                    ],
                    correctAnswer: 1,
                    explanation: "Change Sets allow you to preview how proposed changes to a stack might impact your running resources before you execute them."
                },
                {
                    id: 2,
                    question: "What is 'Configuration Drift' in the context of IaC?",
                    options: [
                        "When someone manually changes a resource, making it different from the code template",
                        "When the code gets too long and hard to read",
                        "When you move infrastructure from one region to another",
                        "When the server starts running slowly"
                    ],
                    correctAnswer: 0,
                    explanation: "Configuration Drift occurs when manual edits are made to live resources, causing a mismatch with the 'source of truth' (the code template). Drift Detection finds these gaps."
                },
                {
                    id: 3,
                    question: "Which tool allows you to write Infrastructure as Code using familiar languages like Python, TypeScript, or Java?",
                    options: [
                        "AWS CloudFormation YAML",
                        "AWS CDK (Cloud Development Kit)",
                        "AWS CLI",
                        "AWS Management Console"
                    ],
                    correctAnswer: 1,
                    explanation: "The AWS CDK is an open-source software development framework to define your cloud application resources using familiar programming languages."
                }
            ]
        }
    },
    module7: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Simulate an Automated Secret Rotation for an RDS Database password.',
                simulationSteps: [
                    '✓ Secrets Manager: Triggering Rotation Lambda',
                    '✓ Lambda: Generating new 32-char password',
                    '✓ Lambda: exec "ALTER USER" on RDS Instance',
                    '✓ Lambda: Updating secret version: "AWSCURRENT"',
                    '✓ App: Fetching new credentials automatically'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Write a basic Ansible Playbook snippet to install and start Nginx on a managed host.',
                filename: 'playbook.yml',
                placeholder: '- name: Install Nginx\n  hosts: all\n  tasks:\n    ...',
                validation: (input) => input.includes('apt') && input.includes('name: nginx') && input.includes('state: started'),
                hint: 'Use the "apt" module for installation and "service" for state.'
            },
            {
                type: 'simulation',
                instruction: 'Execute an SSM Run Command to patch all instances with the "Environment: Prod" tag.',
                simulationSteps: [
                    '✓ Identifying 15 Managed Instances',
                    '✓ Executing AWS-RunPatchBaseline',
                    '✓ Instance-1: Update successful',
                    '✓ Instance-2: Rebooting for kernel patch...',
                    '✓ Compliance Report: 100% Compliant'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "What is the primary technical difference between SSM Parameter Store and Secrets Manager?",
                    options: [
                        "Secrets Manager is free, Parameter Store is expensive",
                        "Secrets Manager supports automatic rotation and native RDS integration; Parameter Store is for simpler config data",
                        "Parameter Store is only for Linux, Secrets Manager is for Windows",
                        "There is no difference"
                    ],
                    correctAnswer: 1,
                    explanation: "While both store data, Secrets Manager is designed for high-value secrets with built-in rotation logic (e.g., changing a database password every 30 days automatically)."
                },
                {
                    id: 2,
                    question: "How can you ensure that an application only retrieves the latest 'Production' version of a configuration value?",
                    options: [
                        "Delete all old versions manually",
                        "Use Parameter Store 'Labels' (e.g., 'Latest' or 'Production') and reference them in the code",
                        "Hardcode the version number in the app",
                        "Rename the parameter every time it changes"
                    ],
                    correctAnswer: 1,
                    explanation: "SSM Parameter Store allows you to attach labels to versions. This way, your app can always ask for 'Production' without needing to know a specific numeric version ID."
                },
                {
                    id: 3,
                    question: "Which service allows you to run commands on a group of EC2 instances without needing an SSH key?",
                    options: [
                        "AWS Lambda",
                        "AWS Systems Manager (SSM) Run Command",
                        "AWS CloudFormation",
                        "AWS CodeDeploy"
                    ],
                    correctAnswer: 1,
                    explanation: "SSM Run Command allows you to securely and remotely manage the configuration of your managed instances without needing SSH/RDP access."
                }
            ]
        }
    },
    module8: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Create a Kubernetes Deployment manifest for 3 replicas of the "aws-app" image.',
                filename: 'deployment.yaml',
                placeholder: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: aws-app\nspec:\n  replicas: ???\n  ...',
                validation: (input) => input.includes('replicas: 3') && input.includes('image: aws-app'),
                hint: 'Set replicas to 3 and define the container image as "aws-app".'
            },
            {
                type: 'simulation',
                instruction: 'Trace a Container Deployment to ECS Fargate with Service Discovery.',
                simulationSteps: [
                    '✓ Building Multi-arch Docker image',
                    '✓ ECR Scan: No High Vulnerabilities',
                    '✓ ECS: Task Definition v5 Registered',
                    '✓ CloudMap: Registering "orders.local" DNS',
                    '✓ ALB: Health check passed for Fargate task'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Add a "healthcheck" to your Dockerfile to ensure the container is ready.',
                filename: 'Dockerfile',
                placeholder: 'HEALTHCHECK --interval=30s ...',
                validation: (input) => input.includes('HEALTHCHECK') && input.includes('CMD') && input.includes('curl'),
                hint: 'Use "HEALTHCHECK" followed by a CMD curl check to localhost.'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "What is the benefit of using AWS Fargate instead of EC2 for running containers?",
                    options: [
                        "It is always cheaper",
                        "It removes the need to manage the underlying servers (Patching, scaling EC2 instances)",
                        "It makes the containers run at 10x speed",
                        "It allows you to use your own hardware"
                    ],
                    correctAnswer: 1,
                    explanation: "Fargate is a 'Serverless' compute engine for containers. You pay for the CPU/RAM used by the container, and AWS handles the management of the underlying infrastructure."
                },
                {
                    id: 2,
                    question: "Which ECS component defines the Docker image, CPU/Memory, and IAM role for a container?",
                    options: [
                        "ECS Cluster",
                        "ECS Service",
                        "ECS Task Definition",
                        "ECR Repository"
                    ],
                    correctAnswer: 2,
                    explanation: "A Task Definition is a text file (in JSON) that describes one or more containers that form your application. It is the 'blueprint' for the container."
                },
                {
                    id: 3,
                    question: "Your container needs to pull a private image from ECR. What must you provide?",
                    options: [
                        "A username and password",
                        "An IAM role (Task Execution Role) with 'ecr:GetDownloadUrlForLayer' permissions",
                        "The public URL of the image",
                        "A credit card number"
                    ],
                    correctAnswer: 1,
                    explanation: "The ECS agent needs an IAM role (the Task Execution Role) to authorize it to pull private images from ECR and send logs to CloudWatch."
                }
            ]
        }
    },
    module9: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Simulate a Distributed Trace in X-Ray for a failing payment request.',
                simulationSteps: [
                    '✓ Entry: API Gateway (200 OK)',
                    '✓ Service: Lambda-Checkout (200 OK)',
                    '✓ Service: DynamoDB-Inventory (200 OK)',
                    '✓ Service: External-Payment (503 Service Unavailable)',
                    '✓ Root Cause: 3rd party API timeout'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Write a CloudWatch Logs Insights query to find the top 5 IPs with "403" status codes.',
                filename: 'query.log',
                placeholder: 'fields @timestamp, @message\n| filter status = "403"\n| ...',
                validation: (input) => input.includes('stats count') && input.includes('by sourceIP') && input.includes('limit 5'),
                hint: 'Use "stats count(*) by sourceIP | sort count desc | limit 5"'
            },
            {
                type: 'simulation',
                instruction: 'Set up a CloudWatch Synthetic Canary to monitor the Login page every 5 minutes.',
                simulationSteps: [
                    '✓ Initializing Headless Chrome Runner',
                    '✓ Navigating to /login',
                    '✓ Entering test credentials',
                    '✓ Verified: "Welcome" text found',
                    '✓ Capturing screenshot for Success log'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "A microservices application is experiencing high latency. Which tool helps you find exactly which internal service call is slow?",
                    options: [
                        "CloudWatch Logs",
                        "AWS X-Ray (Service Maps and Traces)",
                        "CloudTrail",
                        "AWS Trusted Advisor"
                    ],
                    correctAnswer: 1,
                    explanation: "AWS X-Ray provides end-to-end tracing for requests traveling through your application, helping you visualize dependencies and identify performance bottlenecks."
                },
                {
                    id: 2,
                    question: "You want to be notified on your phone when your monthly AWS bill exceeds $10. What should you create?",
                    options: [
                        "A CloudWatch Log Filter",
                        "A CloudWatch Billing Alarm connected to an SNS Topic",
                        "A recurring calendar invite",
                        "A support ticket"
                    ],
                    correctAnswer: 1,
                    explanation: "CloudWatch Billing Alarms monitor your estimated charges. When a threshold is met, they can trigger an SNS (Simple Notification Service) alert to send you an email or SMS."
                },
                {
                    id: 3,
                    question: "Which service records every API call made in your AWS account for security and audit purposes?",
                    options: [
                        "CloudWatch",
                        "CloudTrail",
                        "Config",
                        "VPC Flow Logs"
                    ],
                    correctAnswer: 1,
                    explanation: "AWS CloudTrail is a service that enables governance, compliance, operational auditing, and risk auditing of your AWS account."
                }
            ]
        }
    },
    module10: {
        interactiveSteps: [
            {
                type: 'code',
                instruction: 'Write an IAM Condition to restrict S3 access to a specific VPC (vpc-12345).',
                filename: 'policy.json',
                placeholder: '"Condition": {\n  "StringEquals": {\n    "aws:sourceVpc": "???"\n  }\n}',
                validation: (input) => input.includes('aws:sourceVpc') && input.includes('vpc-12345'),
                hint: 'Use the key "aws:sourceVpc" with value "vpc-12345".'
            },
            {
                type: 'simulation',
                instruction: 'Trace an AWS WAF block on a SQL Injection attempt.',
                simulationSteps: [
                    '✓ Request: GET /users?id=1 OR 1=1',
                    '✓ WAF Rule: "SQLiRule" matched',
                    '✓ Action: BLOCK with 403 Forbidden',
                    '✓ CloudWatch: Logging blocked request metadata',
                    '✓ Security Hub: Incremented "WAF Attacks" metric'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Define a KMS Key Policy for an IAM User named "security-admin".',
                filename: 'kms-policy.json',
                placeholder: '{\n  "Sid": "Allow use of the key",\n  "Principal": {\n    "AWS": "arn:aws:iam::123456789012:user/security-admin"\n  },\n  "Action": [\n    ...\n  ]\n}',
                validation: (input) => input.includes('kms:Encrypt') && input.includes('kms:Decrypt'),
                hint: 'Include "kms:Encrypt" and "kms:Decrypt" in the Action list.'
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "What is the 'Principle of Least Privilege'?",
                    options: [
                        "Giving everyone Admin access to speed up work",
                        "Granting only the bare minimum permissions needed to perform a task",
                        "Only hiring people with 'Junior' in their title",
                        "Making all S3 buckets public"
                    ],
                    correctAnswer: 1,
                    explanation: "Least Privilege is a core security principle. It reduces the 'blast radius'—if a service or account is compromised, the attacker can only do very limited damage."
                },
                {
                    id: 2,
                    question: "How can you securely grant an EC2 instance access to an S3 bucket without storing access keys on the server?",
                    options: [
                        "Hardcode the keys in the app code",
                        "Use an IAM Instance Profile (IAM Role for EC2)",
                        "Email the keys to the server",
                        "You can't; keys are always required"
                    ],
                    correctAnswer: 1,
                    explanation: "IAM Roles for EC2 provide temporary, rotating credentials via the Metadata Service. This is far more secure than storing long-lived 'Access Keys' in configuration files."
                },
                {
                    id: 3,
                    question: "Which service provides a central dashboard for security alerts and compliance checks across multiple AWS services?",
                    options: [
                        "AWS GuardDuty",
                        "AWS Security Hub",
                        "AWS Inspector",
                        "AWS Shield"
                    ],
                    correctAnswer: 1,
                    explanation: "Security Hub aggregates and prioritizes security findings from dynamic services like GuardDuty, Inspector, and IAM Access Analyzer into one central view."
                }
            ]
        }
    },
    module11: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Simulate a Chaos Engineering experiment using AWS Fault Injection Simulator (FIS).',
                simulationSteps: [
                    '✓ Experiment: Terminate 50% of EC2 fleet',
                    '✓ Auto Scaling: Detecting instance unhealthy',
                    '✓ ASG: Launching replacement instances',
                    '✓ ALB: Health checks passing for replacements',
                    '✓ Result: Site remained UP (High Availability verified)'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Write a basic Jest test case to verify an "add" function.',
                filename: 'sum.test.js',
                placeholder: 'test("adds 1 + 2 to equal 3", () => {\n  expect(add(1, 2)).toBe(???);\n});',
                validation: (input) => input.includes('expect') && input.includes('toBe(3)'),
                hint: 'The expected result should be 3.'
            },
            {
                type: 'simulation',
                instruction: 'Run an OWASP ZAP Security Scan in the pipeline.',
                simulationSteps: [
                    '✓ Initializing Dynamic Analysis (DAST)',
                    '✓ Spidering site structure',
                    '✓ Active Scan: Testing for XSS and CSRF',
                    '✓ Found: 0 High, 2 Medium findings',
                    '✓ Generating HTML Report for Artifacts'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "What is the primary purpose of an 'Integration Test'?",
                    options: [
                        "To test a single line of code",
                        "To ensure two or more services (e.g., API and Database) work correctly together",
                        "To test the speed of the developer's typing",
                        "To check if the website looks pretty"
                    ],
                    correctAnswer: 1,
                    explanation: "While unit tests check individual functions, integration tests ensure that the 'links' between components actually work in a real or simulated environment."
                },
                {
                    id: 2,
                    question: "Where in the pipeline should you run your automated tests?",
                    options: [
                        "After the code is live in production",
                        "During the 'Build' stage (Unit tests) and 'Test' stage (Integration/E2E)",
                        "Only on the senior developer's laptop",
                        "At the very end of the month"
                    ],
                    correctAnswer: 1,
                    explanation: "DevOps emphasizes 'Shift Left'—catching bugs as early as possible. Running tests in the Build stage prevents bad code from ever leaving the 'Factory'."
                },
                {
                    id: 3,
                    question: "What is 'Synthetics Monitoring' (Canary Testing)?",
                    options: [
                        "Testing code written in a synthetic language",
                        "Using scripts to simulate user actions (Clicking buttons, logging in) to monitor site health",
                        "Paying people to test the site",
                        "Faking the test results"
                    ],
                    correctAnswer: 1,
                    explanation: "Synthetics (like CloudWatch Synthetics) run 'canaries'—scripts that act like users 24/7 to ensure your most important business flows (like Checkout) are working."
                }
            ]
        }
    },
    module12: {
        interactiveSteps: [
            {
                type: 'simulation',
                instruction: 'Simulate a Disaster Recovery (DR) failover using Route 53 Health Checks.',
                simulationSteps: [
                    '✓ Region-Primary (Dublin) is DOWN',
                    '✓ Route 53: Health check failing for Primary ALBs',
                    '✓ DNS Update: TTL expired, routing to Secondary (London)',
                    '✓ Region-Secondary: Scaling up to meet traffic',
                    '✓ Recovery: Service restored in 120 seconds'
                ],
                validation: () => true
            },
            {
                type: 'code',
                instruction: 'Create an SNS Message JSON for a high-priority incident notification.',
                filename: 'incident.json',
                placeholder: '{\n  "Subject": "INCIDENT: ...",\n  "Message": "...",\n  "Severity": "???"\n}',
                validation: (input) => input.includes('CRITICAL') && input.includes('ASAP'),
                hint: 'Use "CRITICAL" for Severity and include "ASAP" in the Message.'
            },
            {
                type: 'simulation',
                instruction: 'Build a Post-Mortem timeline for a database outage.',
                simulationSteps: [
                    '✓ 14:02 - DB CPU spikes to 100%',
                    '✓ 14:05 - PagerDuty alert acknowledged',
                    '✓ 14:15 - Identified "heavy query" from report module',
                    '✓ 14:20 - Query killed, connection pool reset',
                    '✓ 14:25 - Normal operations resumed'
                ],
                validation: () => true
            }
        ],
        quiz: {
            questions: [
                {
                    id: 1,
                    question: "Your site is returning 500 errors after a deployment. What is the fastest way to restore service?",
                    options: [
                        "Start a new build to try and fix the bug",
                        "Trigger an immediate 'Rollback' to the last known healthy version",
                        "Reboot the internet",
                        "Delete the database"
                    ],
                    correctAnswer: 1,
                    explanation: "The first rule of Incident Management is 'Restore Service First'. Rollbacks shift traffic back to the proven stable version while the team investigates the bug in a safe environment."
                },
                {
                    id: 2,
                    question: "How can CodeDeploy handle an automated rollback?",
                    options: [
                        "It monitors a CloudWatch Alarm and reverses changes if it breaches",
                        "It asks the CEO for permission",
                        "It re-reads the code until it finds the error",
                        "It only works if you have an S3 bucket named 'Rollback'"
                    ],
                    correctAnswer: 1,
                    explanation: "You can configure CodeDeploy to 'Rollback on Alarm'. If an alarm (like 5XX Errors) triggers during or shortly after deployment, the system automatically swaps versions."
                },
                {
                    id: 3,
                    question: "What is a 'Post-Mortem' (Blameless Post-Incident Analysis)?",
                    options: [
                        "Firing the person who broke the code",
                        "A meeting to understand the 'Root Cause' and create preventative actions to ensure it never happens again",
                        "A celebration after a successful launch",
                        "A way to hide the error from the customer"
                    ],
                    correctAnswer: 1,
                    explanation: "A blameless post-mortem focuses on technical and process failures rather than human error. It is key for building a 'Learning Culture' in DevOps."
                }
            ]
        }
    }
};
