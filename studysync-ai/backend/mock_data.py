# backend/mock_data.py
"""
StudySync AI - Academic GPS Rich Multi-Subject Datasets
Comprehensive syllabi, question banks, resources, and analytics for:
1. Database Management Systems (CS-501)
2. Operating Systems (CS-503)
3. Computer Networks (CS-502)
4. Machine Learning & AI (CS-601)
5. Data Structures & Algorithms (CS-301)
"""

STUDENT_PROFILES = {
    "std_rahul_001": {
        "id": "std_rahul_001",
        "name": "Rahul Kumar",
        "email": "rahul.kumar@studysync.ai",
        "semester": "5th Semester",
        "branch": "Computer Science & Engineering",
        "college": "National Institute of Technology",
        "targetExam": "End-Semester University Core Finals",
        "targetDate": "2026-11-20",
        "readinessScore": 84,
        "expectedMarks": 78,
        "totalMarks": 100,
        "passProbability": 92,
        "confidenceLevel": "High",
        "progressPercentage": 75,
        "completedTopicsCount": 18,
        "totalTopicsCount": 24,
        "weakTopics": ["Normalization", "Transactions"],
        "strongTopics": ["SQL", "ER Model", "Relational Algebra"],
        "upcomingTasks": [
            {"id": "task-1", "title": "Revise Critical Concurrency Control & ACID Protocols", "due": "Today, 6:00 PM", "type": "Review", "urgent": True},
            {"id": "task-2", "title": "Complete 5-Question Diagnostic Assessment Quiz", "due": "Today, 9:00 PM", "type": "Quiz", "urgent": False},
            {"id": "task-3", "title": "Practice High-Weightage Problem Decomposition Exercise", "due": "Tomorrow, 11:00 AM", "type": "Practice", "urgent": False}
        ]
    },
    "std_ananya_002": {
        "id": "std_ananya_002",
        "name": "Ananya Sharma",
        "email": "ananya.sharma@studysync.ai",
        "semester": "6th Semester",
        "branch": "Artificial Intelligence & Data Science",
        "college": "Indian Institute of Technology",
        "targetExam": "GATE CS & AI Honors Examination",
        "targetDate": "2026-12-05",
        "readinessScore": 91,
        "expectedMarks": 89,
        "totalMarks": 100,
        "passProbability": 98,
        "confidenceLevel": "Very High",
        "progressPercentage": 88,
        "completedTopicsCount": 21,
        "totalTopicsCount": 24,
        "weakTopics": ["Deep Learning Backprop", "Gradient Clipping"],
        "strongTopics": ["Supervised Learning", "Tree Ensembles", "PCA"],
        "upcomingTasks": [
            {"id": "task-a1", "title": "Benchmark Neural Network Loss Gradients", "due": "Today, 5:00 PM", "type": "Review", "urgent": True},
            {"id": "task-a2", "title": "Solve 15 Previous Year Gate AI/ML Advanced Numericals", "due": "Tomorrow, 2:00 PM", "type": "Practice", "urgent": False}
        ]
    },
    "std_devansh_003": {
        "id": "std_devansh_003",
        "name": "Devansh Patel",
        "email": "devansh.patel@studysync.ai",
        "semester": "4th Semester",
        "branch": "Information Technology",
        "college": "Delhi Technological University",
        "targetExam": "Mid-Term Systems & Networks Assessment",
        "targetDate": "2026-11-12",
        "readinessScore": 68,
        "expectedMarks": 64,
        "totalMarks": 100,
        "passProbability": 80,
        "confidenceLevel": "Moderate",
        "progressPercentage": 45,
        "completedTopicsCount": 11,
        "totalTopicsCount": 24,
        "weakTopics": ["TCP Flow Control", "Subnet Masking"],
        "strongTopics": ["OSI Reference Model", "LAN Architecture"],
        "upcomingTasks": [
            {"id": "task-d1", "title": "Review Sliding Window & Go-Back-N Protocol Diagrams", "due": "Today, 7:30 PM", "type": "Review", "urgent": True},
            {"id": "task-d2", "title": "Take Diagnostic Quiz on Transport Layer Sockets", "due": "Tomorrow, 10:00 AM", "type": "Quiz", "urgent": False}
        ]
    }
}

STUDENT_PROFILE = STUDENT_PROFILES["std_rahul_001"]


CASE_STUDY_DATA = {
    "student": "Rahul Kumar",
    "subject": "Database Management Systems (DBMS)",
    "overallBefore": 48,
    "overallAfter": 84,
    "comparison": [
        {"topic": "ER Model", "before": 80, "after": 90, "change": "+10%"},
        {"topic": "SQL", "before": 85, "after": 92, "change": "+7%"},
        {"topic": "Normalization", "before": 35, "after": 82, "change": "+47%"},
        {"topic": "Transactions", "before": 30, "after": 79, "change": "+49%"}
    ],
    "highlights": [
        "Eliminated critical vulnerability in Concurrency Control within 11 days.",
        "Mastered 3NF & BCNF loss-less decomposition algorithms, raising score by 47%.",
        "Overall exam readiness increased from 48% (at risk) to 84% (honors projection)."
    ]
}

# -------------------------------------------------------------
# 5 COMPREHENSIVE CURRICULAR SYLLABI
# -------------------------------------------------------------

DEFAULT_SYLLABUS = {
    "id": "syl_dbms_101",
    "subjectName": "Database Management Systems (CS-501)",
    "code": "CS-501",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-dbms-1",
            "name": "ER Model & Database Architecture",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "15%",
            "subtopics": [
                "Entity Sets, Weak Entities, Key Constraints",
                "Relationship Sets, Degrees & Cardinality Ratios",
                "Specialization, Generalization & Aggregation",
                "Conversion of ER Schemas into Relational Tables"
            ]
        },
        {
            "id": "t-dbms-2",
            "name": "Relational Algebra & Calculus",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "15%",
            "subtopics": [
                "Select, Project, Cartesian Product, Division",
                "Set Operations: Union, Intersection, Set Difference",
                "Theta, Equi, Natural and Outer Joins",
                "Tuple & Domain Relational Calculus Invariants"
            ]
        },
        {
            "id": "t-dbms-3",
            "name": "SQL & Query Optimization",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "25%",
            "subtopics": [
                "DDL, DML, DCL & Complex Nested Subqueries",
                "Group By, Having, Window Functions & CTEs",
                "Views, Triggers, Indexes & Query Cost Plans",
                "Transaction Control Commands (Commit, Rollback, Savepoint)"
            ]
        },
        {
            "id": "t-dbms-4",
            "name": "Normalization & Schema Refinement",
            "status": "weak",
            "masteryScore": 35,
            "weightage": "20%",
            "subtopics": [
                "Functional Dependencies & Armstrong's Axioms",
                "Candidate Keys & Minimal Covers of FDs",
                "1NF, 2NF, 3NF and Boyce-Codd (BCNF) Normal Forms",
                "Lossless Join Decomposition & Dependency Preservation Tests"
            ]
        },
        {
            "id": "t-dbms-5",
            "name": "Transactions & Concurrency Control",
            "status": "weak",
            "masteryScore": 30,
            "weightage": "25%",
            "subtopics": [
                "ACID Properties & Transaction State Diagrams",
                "Conflict & View Serializability Precedence Graphs",
                "Lock-Based Protocols: Strict & Rigorous 2PL",
                "Deadlock Prevention, Banker's Concept & Write-Ahead Logging (WAL)"
            ]
        }
    ]
}

OS_SYLLABUS = {
    "id": "syl_os_103",
    "subjectName": "Operating Systems (CS-503)",
    "code": "CS-503",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-os-1",
            "name": "Process Management & CPU Scheduling",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "20%",
            "subtopics": [
                "Process Control Block (PCB) & Context Switching",
                "Process States, Forking & IPC Mechanism",
                "Preemptive vs Non-Preemptive Scheduling",
                "FCFS, SJF, Priority, Round Robin & Multi-Level Queue Scheduling"
            ]
        },
        {
            "id": "t-os-2",
            "name": "Process Synchronization & Concurrency",
            "status": "weak",
            "masteryScore": 42,
            "weightage": "25%",
            "subtopics": [
                "Critical Section Problem & Race Conditions",
                "Peterson's Algorithm & Hardware Synchronization (TestAndSet)",
                "Counting & Binary Semaphores, Mutex Locks",
                "Classic Problems: Bounded-Buffer, Readers-Writers, Dining Philosophers"
            ]
        },
        {
            "id": "t-os-3",
            "name": "Deadlocks & Avoidance Algorithms",
            "status": "weak",
            "masteryScore": 38,
            "weightage": "20%",
            "subtopics": [
                "4 Coffman Conditions for Deadlock",
                "Resource Allocation Graph (RAG) & Cycle Detection",
                "Banker's Algorithm: Safety & Resource-Request Algorithms",
                "Deadlock Recovery: Process Termination & Resource Preemption"
            ]
        },
        {
            "id": "t-os-4",
            "name": "Memory Management & Virtual Memory",
            "status": "in-progress",
            "masteryScore": 65,
            "weightage": "20%",
            "subtopics": [
                "Logical vs Physical Address Space, MMU & Dynamic Loading",
                "Paging Hardware, Translation Lookaside Buffer (TLB)",
                "Segmentation with Paging & Multi-Level Page Tables",
                "Demand Paging, Page Faults, Page Replacement: FIFO, LRU, Optimal & Thrashing"
            ]
        },
        {
            "id": "t-os-5",
            "name": "File Systems & Storage Management",
            "status": "mastered",
            "masteryScore": 85,
            "weightage": "15%",
            "subtopics": [
                "File Control Block (Inodes), Directory Structures",
                "Allocation Methods: Contiguous, Linked & Indexed",
                "Free Space Management: Bit Vectors, Linked Lists",
                "Disk Scheduling: FCFS, SSTF, SCAN, C-SCAN & LOOK"
            ]
        }
    ]
}

CN_SYLLABUS = {
    "id": "syl_cn_102",
    "subjectName": "Computer Networks (CS-502)",
    "code": "CS-502",
    "semester": "5th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-cn-1",
            "name": "OSI & TCP/IP Layered Architecture",
            "status": "mastered",
            "masteryScore": 92,
            "weightage": "15%",
            "subtopics": [
                "7-Layer OSI Reference Model vs TCP/IP Suite",
                "Encapsulation, De-encapsulation & Service Primitives",
                "Physical Layer Media: Guided vs Unguided",
                "Transmission Impairments: Attenuation, Distortion & Noise"
            ]
        },
        {
            "id": "t-cn-2",
            "name": "Data Link Layer & Flow Control",
            "status": "mastered",
            "masteryScore": 86,
            "weightage": "20%",
            "subtopics": [
                "Framing Techniques: Byte & Bit Stuffing",
                "Error Detection & Correction: CRC (Polynomial Codes), Hamming Codes",
                "Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat",
                "MAC Protocols: Pure ALOHA, Slotted ALOHA, CSMA/CD, CSMA/CA"
            ]
        },
        {
            "id": "t-cn-3",
            "name": "Network Layer & Routing Protocols",
            "status": "weak",
            "masteryScore": 45,
            "weightage": "25%",
            "subtopics": [
                "IPv4 vs IPv6 Addressing, Subnetting & CIDR Calculation",
                "ARP, RARP, ICMP, DHCP & NAT Protocols",
                "Distance Vector (Bellman-Ford) & Count-to-Infinity Problem",
                "Link State Routing (Dijkstra) & BGP/OSPF Architectures"
            ]
        },
        {
            "id": "t-cn-4",
            "name": "Transport Layer & TCP Congestion Control",
            "status": "weak",
            "masteryScore": 40,
            "weightage": "25%",
            "subtopics": [
                "TCP vs UDP Comparison & Port Addressing",
                "TCP 3-Way Handshake, Connection Teardown & State Transition",
                "Flow Control via Sliding Window with Advertised Window",
                "Congestion Control: Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery"
            ]
        },
        {
            "id": "t-cn-5",
            "name": "Application Layer & Network Security",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "15%",
            "subtopics": [
                "DNS Hierarchical Resolution & Record Types",
                "HTTP/1.1 vs HTTP/2 vs HTTP/3 Persistent Sockets",
                "Symmetric vs Asymmetric Cryptography (DES, AES, RSA)",
                "Digital Signatures, SSL/TLS Handshake & Firewalls"
            ]
        }
    ]
}

ML_SYLLABUS = {
    "id": "syl_ml_104",
    "subjectName": "Machine Learning & AI (CS-601)",
    "code": "CS-601",
    "semester": "6th Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-ml-1",
            "name": "Supervised Learning & Linear Models",
            "status": "mastered",
            "masteryScore": 85,
            "weightage": "20%",
            "subtopics": [
                "Linear Regression, Cost Function (MSE), Gradient Descent",
                "Multivariate Regression & Learning Rate Optimization",
                "Logistic Regression, Log-Odds & Sigmoid Activation",
                "Regularization: L1 Lasso (Feature Sparsity) vs L2 Ridge"
            ]
        },
        {
            "id": "t-ml-2",
            "name": "Classification & Tree-Based Ensembles",
            "status": "in-progress",
            "masteryScore": 72,
            "weightage": "25%",
            "subtopics": [
                "Decision Trees: Entropy, Information Gain, Gini Impurity",
                "Pruning Techniques to Prevent Overfitting",
                "Random Forests & Bootstrap Aggregating (Bagging)",
                "Boosting Algorithms: AdaBoost, Gradient Boosting, XGBoost"
            ]
        },
        {
            "id": "t-ml-3",
            "name": "Deep Learning & Neural Networks",
            "status": "weak",
            "masteryScore": 40,
            "weightage": "25%",
            "subtopics": [
                "Perceptrons & Multi-Layer Perceptrons (MLP)",
                "Activation Functions: Sigmoid, Tanh, ReLU, LeakyReLU, Softmax",
                "Backpropagation & Computation Graphs (Chain Rule)",
                "Vanishing/Exploding Gradients, Dropout, Batch Normalization"
            ]
        },
        {
            "id": "t-ml-4",
            "name": "Unsupervised Learning & Clustering",
            "status": "mastered",
            "masteryScore": 88,
            "weightage": "15%",
            "subtopics": [
                "K-Means Clustering & Elbow Method for Optimal K",
                "Hierarchical Clustering & Dendrogram Interpretation",
                "Dimensionality Reduction: Principal Component Analysis (PCA)",
                "Singular Value Decomposition (SVD) & t-SNE Foundations"
            ]
        },
        {
            "id": "t-ml-5",
            "name": "Model Evaluation & Validation Metrics",
            "status": "in-progress",
            "masteryScore": 68,
            "weightage": "15%",
            "subtopics": [
                "Confusion Matrix: Precision, Recall, Specificity, F1-Score",
                "ROC Curves & Area Under the Curve (AUC)",
                "Bias-Variance Tradeoff & K-Fold Cross Validation",
                "Hyperparameter Tuning: Grid Search vs Random Search"
            ]
        }
    ]
}

DSA_SYLLABUS = {
    "id": "syl_dsa_105",
    "subjectName": "Data Structures & Algorithms (CS-301)",
    "code": "CS-301",
    "semester": "3rd Semester",
    "credits": 4,
    "totalWeightage": "100 Marks",
    "topics": [
        {
            "id": "t-dsa-1",
            "name": "Arrays, Strings & Linked Lists",
            "status": "mastered",
            "masteryScore": 95,
            "weightage": "15%",
            "subtopics": [
                "Two-Pointer Technique & Sliding Window Optimization",
                "Prefix Sums & Kadane's Algorithm for Maximum Subarray",
                "Singly, Doubly & Circular Linked List Reversal",
                "Floyd's Cycle-Finding Algorithm (Tortoise and Hare)"
            ]
        },
        {
            "id": "t-dsa-2",
            "name": "Stacks, Queues & Recursion",
            "status": "mastered",
            "masteryScore": 90,
            "weightage": "15%",
            "subtopics": [
                "Monotonic Stacks & Next Greater Element Problem",
                "Infix, Prefix and Postfix Expression Conversion",
                "Circular Queue & Deque Implementation",
                "Recursion Trees, Master Theorem & Backtracking Patterns"
            ]
        },
        {
            "id": "t-dsa-3",
            "name": "Trees, Binary Search & Heaps",
            "status": "in-progress",
            "masteryScore": 70,
            "weightage": "25%",
            "subtopics": [
                "Binary Tree Traversals (Inorder, Preorder, Postorder, Level-Order)",
                "Binary Search Trees (BST): Insertion, Deletion, Validation",
                "Self-Balancing Trees: AVL Tree Rotations & Red-Black Trees",
                "Min-Heap, Max-Heap, Heapify & HeapSort Algorithm"
            ]
        },
        {
            "id": "t-dsa-4",
            "name": "Graph Algorithms & Shortest Paths",
            "status": "weak",
            "masteryScore": 38,
            "weightage": "25%",
            "subtopics": [
                "Graph Representation: Adjacency Matrix vs Adjacency List",
                "BFS & DFS: Connected Components, Cycle Detection",
                "Dijkstra's Shortest Path Algorithm (Priority Queue)",
                "Bellman-Ford, Floyd-Warshall & Minimum Spanning Trees (Kruskal, Prim)"
            ]
        },
        {
            "id": "t-dsa-5",
            "name": "Dynamic Programming & Greedy Approaches",
            "status": "weak",
            "masteryScore": 32,
            "weightage": "20%",
            "subtopics": [
                "Memoization (Top-Down) vs Tabulation (Bottom-Up)",
                "0/1 Knapsack Problem & Unbounded Knapsack",
                "Longest Common Subsequence (LCS) & Longest Increasing Subsequence (LIS)",
                "Matrix Chain Multiplication & Interval Scheduling"
            ]
        }
    ]
}

# -------------------------------------------------------------
# LEARNING DNA & PERSONA PROFILES
# -------------------------------------------------------------

LEARNING_DNA = {
    "studentId": "std_rahul_001",
    "primaryLearningStyle": "Visual & Active Problem Solving",
    "learningSpeed": 84,
    "attentionScore": 76,
    "consistencyScore": 72,
    "retentionRate": 81,
    "preferredTime": "Evening (6:00 PM - 10:00 PM)",
    "optimalSessionDuration": "45 Minutes (Pomodoro)",
    "radarMetrics": [
        {"metric": "Conceptual Grasp", "score": 85},
        {"metric": "Analytical Speed", "score": 78},
        {"metric": "Exam Stamina", "score": 70},
        {"metric": "Syntax Accuracy", "score": 92},
        {"metric": "Error Diagnosis", "score": 82},
        {"metric": "Retention", "score": 80}
    ],
    "history": [
        {"day": "Day 1", "speed": 60, "attention": 50, "consistency": 40},
        {"day": "Day 4", "speed": 68, "attention": 60, "consistency": 55},
        {"day": "Day 8", "speed": 75, "attention": 70, "consistency": 65},
        {"day": "Day 12", "speed": 84, "attention": 76, "consistency": 72}
    ]
}

# -------------------------------------------------------------
# MULTI-SUBJECT QUIZ BANK
# -------------------------------------------------------------

QUIZ_BANK = {
    # DBMS
    "Transactions": [
        {
            "id": "q-tx-1",
            "topic": "Transactions",
            "question": "Which ACID property guarantees that a transaction's operations are either all committed or completely rolled back?",
            "options": ["Atomicity", "Consistency", "Isolation", "Durability"],
            "correctAnswer": 0,
            "explanation": "Atomicity states that all operations of a transaction must either complete successfully or have no effect at all (all-or-nothing principle)."
        },
        {
            "id": "q-tx-2",
            "topic": "Transactions",
            "question": "In conflict serializability, two actions are considered in conflict if they belong to different transactions, access the same item, and at least one is a:",
            "options": ["Read operation", "Write operation", "Abort operation", "Commit operation"],
            "correctAnswer": 1,
            "explanation": "Two operations conflict if they are ordered by different transactions on the same data item and at least one is a Write (W-R, R-W, or W-W)."
        },
        {
            "id": "q-tx-3",
            "topic": "Transactions",
            "question": "What is the primary guarantee provided by the Strict Two-Phase Locking (Strict 2PL) protocol?",
            "options": [
                "It eliminates all deadlocks completely without waiting",
                "It prevents cascading aborts by holding all exclusive locks until transaction commit",
                "It guarantees maximum concurrency with zero lock contention",
                "It allows transactions to release write locks during the shrinking phase"
            ],
            "correctAnswer": 1,
            "explanation": "Strict 2PL prevents cascading rollbacks by holding all exclusive (X) locks until the transaction ends (commit or abort)."
        },
        {
            "id": "q-tx-4",
            "topic": "Transactions",
            "question": "Which graph-based method is employed to test whether a given concurrent schedule is Conflict Serializable?",
            "options": ["Wait-For Graph", "Precedence (Serialization) Graph", "Resource Allocation Graph", "State Transition Graph"],
            "correctAnswer": 1,
            "explanation": "A schedule is conflict serializable if and only if its precedence graph contains no directed cycles."
        },
        {
            "id": "q-tx-5",
            "topic": "Transactions",
            "question": "Under Write-Ahead Logging (WAL), what must be written to stable storage before a dirty data page is flushed to disk?",
            "options": [
                "The corresponding log record containing undo/redo entries",
                "The entire operating system kernel buffer pool",
                "A full database checkpoint dump",
                "An index reconstruction table"
            ],
            "correctAnswer": 0,
            "explanation": "WAL rules mandate that log records describing a change must reach persistent storage before the modified data page is written to disk."
        }
    ],
    "Normalization": [
        {
            "id": "q-nm-1",
            "topic": "Normalization",
            "question": "A relation is in Second Normal Form (2NF) if and only if it is in 1NF and contains no:",
            "options": [
                "Transitive dependencies",
                "Partial functional dependencies on any candidate key",
                "Multi-valued dependencies",
                "Non-prime attributes"
            ],
            "correctAnswer": 1,
            "explanation": "2NF requires that no non-prime attribute is functionally dependent on a proper subset of any candidate key."
        },
        {
            "id": "q-nm-2",
            "topic": "Normalization",
            "question": "For a relation R to be in Boyce-Codd Normal Form (BCNF), for every non-trivial functional dependency X -> Y, X must be a:",
            "options": ["Primary key only", "Superkey of R", "Single atomic attribute", "Foreign key to another table"],
            "correctAnswer": 1,
            "explanation": "In BCNF, every determinant X in non-trivial FD X -> Y must strictly be a superkey of the relation."
        },
        {
            "id": "q-nm-3",
            "topic": "Normalization",
            "question": "Which property can ALWAYS be preserved during 3NF decomposition, but is NOT always achievable in BCNF?",
            "options": ["Lossless Join", "Dependency Preservation", "Elimination of all nulls", "Zero storage overhead"],
            "correctAnswer": 1,
            "explanation": "3NF synthesis always guarantees both Lossless Join and Dependency Preservation. BCNF guarantees Lossless Join but cannot always preserve FDs."
        },
        {
            "id": "q-nm-4",
            "topic": "Normalization",
            "question": "Given Armstrong's Axioms, which inference rule states that if X -> Y and Y -> Z, then X -> Z?",
            "options": ["Augmentation", "Reflexivity", "Transitivity", "Decomposition"],
            "correctAnswer": 2,
            "explanation": "The Transitivity rule states that if X determines Y and Y determines Z, then X determines Z."
        },
        {
            "id": "q-nm-5",
            "topic": "Normalization",
            "question": "What is the primary operational disadvantage of excessive over-normalization in high-throughput transactional systems?",
            "options": [
                "High storage footprint due to duplicated strings",
                "High join computational overhead when reconstructing records for queries",
                "Inability to define foreign key constraints",
                "Increased probability of insertion anomalies"
            ],
            "correctAnswer": 1,
            "explanation": "Over-normalizing splits data across many tables, forcing frequent expensive multi-table JOIN operations that hurt query read latency."
        }
    ],

    # OPERATING SYSTEMS
    "Process Management & CPU Scheduling": [
        {
            "id": "q-os-1",
            "topic": "Process Management & CPU Scheduling",
            "question": "What CPU scheduling algorithm gives the minimum average waiting time for a given set of processes with known burst times?",
            "options": ["First-Come First-Served (FCFS)", "Shortest Job First (SJF)", "Round Robin (RR)", "Priority Scheduling"],
            "correctAnswer": 1,
            "explanation": "SJF (and its preemptive version SRTF) is mathematically provable to yield the minimum average waiting time."
        },
        {
            "id": "q-os-2",
            "topic": "Process Management & CPU Scheduling",
            "question": "In Round Robin scheduling, what happens if the time quantum is chosen to be extremely large?",
            "options": [
                "It degenerates into First-Come First-Served (FCFS)",
                "The CPU experiences frequent context-switch thrashing",
                "Every process experiences starvation",
                "The system response time becomes instantaneous"
            ],
            "correctAnswer": 0,
            "explanation": "If the time slice is larger than the longest burst time, no process is preempted, making it behave identically to FCFS."
        },
        {
            "id": "q-os-3",
            "topic": "Process Management & CPU Scheduling",
            "question": "Which of the following information is NOT typically stored in a Process Control Block (PCB)?",
            "options": [
                "Process State & Program Counter",
                "CPU Register values",
                "List of all users currently logged into the web server",
                "Memory management information (base/limit registers or page tables)"
            ],
            "correctAnswer": 2,
            "explanation": "PCB stores process-specific state (PC, registers, state, open files, memory maps), not global server user lists."
        },
        {
            "id": "q-os-4",
            "topic": "Process Management & CPU Scheduling",
            "question": "What is the primary overhead associated with frequent CPU context switching?",
            "options": [
                "Saving and restoring registers, flushing TLB, and cache invalidation",
                "Physical degradation of hard drive spindle bearings",
                "Recompilation of source code during execution",
                "Reinstallation of operating system device drivers"
            ],
            "correctAnswer": 0,
            "explanation": "Context switching incurs CPU time saving/restoring register state and costs from CPU cache pollution and TLB invalidation."
        },
        {
            "id": "q-os-5",
            "topic": "Process Management & CPU Scheduling",
            "question": "Which scheduling algorithm was specifically designed to prevent low-priority process starvation?",
            "options": ["Multi-Level Feedback Queue with Aging", "Non-preemptive Priority without Aging", "Strict FCFS", "Random Selection"],
            "correctAnswer": 0,
            "explanation": "Aging gradually increases the priority of processes that wait in the system for a long time, preventing starvation."
        }
    ],
    "Process Synchronization & Concurrency": [
        {
            "id": "q-sync-1",
            "topic": "Process Synchronization & Concurrency",
            "question": "Which three requirements must any valid solution to the Critical Section problem strictly satisfy?",
            "options": [
                "Mutual Exclusion, Progress, and Bounded Waiting",
                "Atomicity, Consistency, and Durability",
                "Serializability, Deadlock, and Paging",
                "High Speed, Low Memory, and Encryption"
            ],
            "correctAnswer": 0,
            "explanation": "Any correct critical section solution must guarantee Mutual Exclusion, Progress, and Bounded Waiting."
        },
        {
            "id": "q-sync-2",
            "topic": "Process Synchronization & Concurrency",
            "question": "What is the key difference between a Binary Semaphore and a Mutex Lock?",
            "options": [
                "A Mutex has ownership semantics (only the locking thread can unlock it), while a Semaphore can be signaled by any thread",
                "Semaphores only operate on 64-bit architectures",
                "Mutex locks can only take values between 0 and 100",
                "Semaphores are strictly implemented in hardware microcode"
            ],
            "correctAnswer": 0,
            "explanation": "A mutex can only be released by the thread that acquired it. A semaphore has no ownership and is a signaling mechanism."
        },
        {
            "id": "q-sync-3",
            "topic": "Process Synchronization & Concurrency",
            "question": "In Peterson's solution for two processes, what shared variables are used to ensure mutual exclusion?",
            "options": [
                "int turn; boolean flag[2];",
                "int mutex; int counter;",
                "semaphore S; condition_var cv;",
                "file descriptor array"
            ],
            "correctAnswer": 0,
            "explanation": "Peterson's algorithm relies on 'turn' (whose turn it is) and 'flag[2]' (intent of a process to enter the critical section)."
        },
        {
            "id": "q-sync-4",
            "topic": "Process Synchronization & Concurrency",
            "question": "What happens when wait() (or P operation) is invoked on a counting semaphore whose current integer value is 0?",
            "options": [
                "The invoking process is blocked and placed in the semaphore's wait queue",
                "The semaphore value becomes -1 and the process continues immediately",
                "The operating system restarts the kernel",
                "The process terminates with an illegal instruction exception"
            ],
            "correctAnswer": 0,
            "explanation": "When value <= 0, wait() decrements and blocks the calling process until another process calls signal() (V operation)."
        },
        {
            "id": "q-sync-5",
            "topic": "Process Synchronization & Concurrency",
            "question": "In the Classic Dining Philosophers problem, what condition causes a deadlock if all 5 philosophers act simultaneously?",
            "options": [
                "Every philosopher simultaneously picks up their left chopstick and waits for the right chopstick",
                "A philosopher drops a chopstick on the floor",
                "All philosophers decide to think indefinitely",
                "The spaghetti runs out of the shared bowl"
            ],
            "correctAnswer": 0,
            "explanation": "If every philosopher grabs their left fork concurrently, a circular wait occurs where each holds one fork and waits for the next."
        }
    ],
    "Deadlocks & Avoidance Algorithms": [
        {
            "id": "q-dl-1",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "Which of the following is NOT one of the 4 Coffman conditions required for a deadlock to exist?",
            "options": [
                "Mutual Exclusion",
                "Hold and Wait",
                "Preemption Allowed",
                "Circular Wait"
            ],
            "correctAnswer": 2,
            "explanation": "The 4 conditions are Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait. If preemption is allowed, deadlocks cannot occur."
        },
        {
            "id": "q-dl-2",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "What is the core principle of Dijkstra's Banker's Algorithm for deadlock avoidance?",
            "options": [
                "Allocate resources only if the resulting system state remains in a SAFE state",
                "Kill the lowest-priority process whenever resource contention exceeds 80%",
                "Format memory banks periodically to prevent resource circularities",
                "Deny all resource requests until all prior processes finish"
            ],
            "correctAnswer": 0,
            "explanation": "Banker's Algorithm tests if allocating resources will leave the system in a safe state (a sequence exists where all processes can finish)."
        },
        {
            "id": "q-dl-3",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "In a Resource Allocation Graph (RAG) where each resource type has ONLY ONE instance, what does the presence of a cycle signify?",
            "options": [
                "A deadlock definitely exists",
                "A deadlock might exist if another cycle appears",
                "The system is guaranteed to be in a safe state",
                "The CPU has entered an infinite spinlock"
            ],
            "correctAnswer": 0,
            "explanation": "For single-instance resource systems, a cycle in the RAG is both necessary and sufficient for a deadlock."
        },
        {
            "id": "q-dl-4",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "How can the 'Circular Wait' condition be mathematically prevented in system design?",
            "options": [
                "By imposing a strict global total ordering on all resource types and requiring processes to request in increasing order",
                "By allocating unlimited RAM to every user process",
                "By disabling multitasking and running one program at a time",
                "By ignoring lock acquisitions"
            ],
            "correctAnswer": 0,
            "explanation": "Imposing a linear resource ordering F: R -> N and requiring requests in strictly increasing numerical order breaks circular wait."
        },
        {
            "id": "q-dl-5",
            "topic": "Deadlocks & Avoidance Algorithms",
            "question": "What is the key disadvantage of Deadlock Prevention compared to Deadlock Detection & Recovery?",
            "options": [
                "Prevention leads to lower device utilization and reduced system throughput",
                "Prevention consumes 100% of the CPU execution cycle",
                "Prevention cannot be coded in modern operating systems",
                "Prevention causes memory leak exceptions"
            ],
            "correctAnswer": 0,
            "explanation": "Deadlock prevention restricts how resources are requested, which artificially lowers concurrency and resource utilization."
        }
    ],

    # COMPUTER NETWORKS
    "Network Layer & Routing Protocols": [
        {
            "id": "q-net-1",
            "topic": "Network Layer & Routing Protocols",
            "question": "What is the network address for the host IP 192.168.10.74 with subnet mask 255.255.255.192 (/26)?",
            "options": ["192.168.10.0", "192.168.10.64", "192.168.10.128", "192.168.10.72"],
            "correctAnswer": 1,
            "explanation": "74 in binary is 01001010. Mask 192 is 11000000. Bitwise AND gives 01000000 = 64, so network address is 192.168.10.64."
        },
        {
            "id": "q-net-2",
            "topic": "Network Layer & Routing Protocols",
            "question": "Which algorithm is utilized by the Open Shortest Path First (OSPF) Link-State routing protocol?",
            "options": ["Bellman-Ford Algorithm", "Dijkstra's Shortest Path Algorithm", "Floyd-Warshall Algorithm", "Kruskal's Algorithm"],
            "correctAnswer": 1,
            "explanation": "OSPF is a link-state routing protocol that runs Dijkstra's algorithm to compute the shortest path tree from each router."
        },
        {
            "id": "q-net-3",
            "topic": "Network Layer & Routing Protocols",
            "question": "What classic problem occurs in Distance Vector routing protocols like RIP when a network link fails?",
            "options": ["Count-to-Infinity Problem", "Buffer Overflow", "SYN Flood", "Packet Fragmentation"],
            "correctAnswer": 0,
            "explanation": "Distance Vector routing suffers from slow convergence and routing loops called the count-to-infinity problem when links break."
        },
        {
            "id": "q-net-4",
            "topic": "Network Layer & Routing Protocols",
            "question": "Which protocol is responsible for resolving a known IPv4 address to a physical MAC address on a local area network?",
            "options": ["DNS", "DHCP", "ARP (Address Resolution Protocol)", "NAT"],
            "correctAnswer": 2,
            "explanation": "ARP broadcasts a request on the local link to find the MAC address corresponding to a target IP address."
        },
        {
            "id": "q-net-5",
            "topic": "Network Layer & Routing Protocols",
            "question": "In IPv4 header fields, what is the role of Time to Live (TTL)?",
            "options": [
                "It specifies the timestamp when the packet was created",
                "It prevents packets from circulating indefinitely in routing loops by decrementing at every hop",
                "It sets the maximum download speed of the TCP connection",
                "It measures the latency between client and server"
            ],
            "correctAnswer": 1,
            "explanation": "Each router decrements the TTL by 1. When TTL reaches 0, the packet is discarded and an ICMP Time Exceeded message is sent."
        }
    ],

    # MACHINE LEARNING
    "Deep Learning & Neural Networks": [
        {
            "id": "q-dl-nn-1",
            "topic": "Deep Learning & Neural Networks",
            "question": "Why is the ReLU (Rectified Linear Unit) activation function preferred over Sigmoid in deep neural networks?",
            "options": [
                "It mitigates the vanishing gradient problem for positive inputs and computes faster",
                "It guarantees output bounded strictly between 0 and 1",
                "It automatically prunes redundant weights during initialization",
                "It eliminates the need for backpropagation"
            ],
            "correctAnswer": 0,
            "explanation": "Sigmoid saturates for large values (derivative near 0), causing vanishing gradients. ReLU has constant derivative of 1 for x > 0."
        },
        {
            "id": "q-dl-nn-2",
            "topic": "Deep Learning & Neural Networks",
            "question": "What is the primary role of the Backpropagation algorithm in training multi-layer perceptrons?",
            "options": [
                "Applying the calculus chain rule to calculate gradients of the loss with respect to each weight",
                "Sorting training input examples alphabetically",
                "Compressing PNG image files before inference",
                "Translating high-level Python code to binary machine instructions"
            ],
            "correctAnswer": 0,
            "explanation": "Backpropagation computes the partial derivative (gradient) of the loss function with respect to each network parameter via chain rule."
        },
        {
            "id": "q-dl-nn-3",
            "topic": "Deep Learning & Neural Networks",
            "question": "Which regularization technique randomly deactivates a fraction of neurons during training to prevent co-adaptation?",
            "options": ["Batch Normalization", "Dropout", "Early Stopping", "Gradient Clipping"],
            "correctAnswer": 1,
            "explanation": "Dropout randomly sets a percentage of neuron activations to zero during training, preventing individual neurons from co-adapting."
        },
        {
            "id": "q-dl-nn-4",
            "topic": "Deep Learning & Neural Networks",
            "question": "Which loss function is universally paired with Softmax output activation for multi-class classification?",
            "options": ["Mean Squared Error (MSE)", "Categorical Cross-Entropy", "Hinge Loss", "Huber Loss"],
            "correctAnswer": 1,
            "explanation": "Categorical cross-entropy measures the distance between the true distribution and predicted Softmax probabilities."
        },
        {
            "id": "q-dl-nn-5",
            "topic": "Deep Learning & Neural Networks",
            "question": "What is the primary motivation for introducing Batch Normalization in deep network architectures?",
            "options": [
                "To stabilize training by normalizing intermediate layer activations to zero mean and unit variance",
                "To decrease the dataset size by downsampling image pixels",
                "To encrypt weights against adversarial attacks",
                "To convert convolutional layers into recurrent layers"
            ],
            "correctAnswer": 0,
            "explanation": "Batch Normalization reduces internal covariate shift by standardizing layer inputs across mini-batches."
        }
    ],

    # DATA STRUCTURES & ALGORITHMS
    "Graph Algorithms & Shortest Paths": [
        {
            "id": "q-gr-1",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "What is the time complexity of Dijkstra's algorithm implemented with a Min-Heap (priority queue) for graph G=(V, E)?",
            "options": ["O(V^2)", "O((V + E) log V)", "O(V * E)", "O(E^2)"],
            "correctAnswer": 1,
            "explanation": "Using a binary min-heap priority queue, extracting min takes O(V log V) and edge relaxations take O(E log V), yielding O((V + E) log V)."
        },
        {
            "id": "q-gr-2",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "Why does Dijkstra's algorithm fail on graphs containing negative edge weights?",
            "options": [
                "It greedily assumes that adding more edges to a settled shortest path can never decrease its total length",
                "It causes a stack overflow in recursive queue traversal",
                "Negative numbers cannot be stored in binary heaps",
                "It only works on directed acyclic graphs"
            ],
            "correctAnswer": 0,
            "explanation": "Dijkstra's assumes once a node is visited, its distance is finalized. Negative weights violate this monotonic non-decreasing property."
        },
        {
            "id": "q-gr-3",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "Which algorithm is capable of computing single-source shortest paths on graphs with negative edge weights and detecting negative cycles?",
            "options": ["Bellman-Ford Algorithm", "Breadth-First Search (BFS)", "Prim's Algorithm", "Kruskal's Algorithm"],
            "correctAnswer": 0,
            "explanation": "Bellman-Ford relaxes all E edges V-1 times. A V-th iteration that still updates distances confirms a negative cycle."
        },
        {
            "id": "q-gr-4",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "In a directed graph, what does Topological Sorting produce?",
            "options": [
                "A linear ordering of vertices such that for every directed edge u -> v, vertex u comes before v",
                "A minimum spanning tree connecting all nodes with least weight",
                "The Eulerian path visiting every edge exactly once",
                "A list of strongly connected components sorted by degree"
            ],
            "correctAnswer": 0,
            "explanation": "Topological sort orders DAG vertices linearly such that directed edges only point from earlier to later elements."
        },
        {
            "id": "q-gr-5",
            "topic": "Graph Algorithms & Shortest Paths",
            "question": "What data structure is utilized in Kruskal's algorithm to detect cycles efficiently when adding edges?",
            "options": ["Disjoint Set Union (Union-Find) with path compression", "Fibonacci Heap", "Suffix Automaton", "Circular Linked List"],
            "correctAnswer": 0,
            "explanation": "Kruskal's sorts edges by weight and uses Disjoint Set Union (DSU) to check in near O(1) if endpoints belong to the same component."
        }
    ]
}

# -------------------------------------------------------------
# MULTI-SUBJECT ACADEMIC RESOURCES LIBRARY
# -------------------------------------------------------------

RESOURCES = [
    # DBMS
    {
        "id": "res-db-1",
        "subject": "Database Management Systems (CS-501)",
        "title": "Transactions & Concurrency Control Crash Course",
        "type": "Video",
        "duration": "45 mins",
        "author": "Dr. S. K. Sharma (IIT Delhi)",
        "topic": "Transactions",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=concurrency+control+dbms+conflict+serializability",
        "description": "Step-by-step resolution of precedence graphs and testing conflict serializability with clear diagrams."
    },
    {
        "id": "res-db-2",
        "subject": "Database Management Systems (CS-501)",
        "title": "Normalization From 1NF to BCNF: Master Guide",
        "type": "Notes",
        "pages": "18 Pages PDF",
        "author": "StudySync Academic Team",
        "topic": "Normalization",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.google.com/search?q=normalization+1nf+2nf+3nf+bcnf+cheat+sheet+pdf",
        "description": "All Armstrong's axioms explained with shortcut tricks to identify candidate keys and test lossless join."
    },
    {
        "id": "res-db-3",
        "subject": "Database Management Systems (CS-501)",
        "title": "SQL Subqueries & Window Functions Drill Sheet",
        "type": "Practice Questions",
        "problems": "35 Problems",
        "author": "DBMS Mastery Lab",
        "topic": "SQL",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=sql+nested+subqueries+window+functions+gate",
        "description": "Real university exam problems on nested subqueries, grouping, and correlated subqueries with test answers."
    },

    # OPERATING SYSTEMS
    {
        "id": "res-os-1",
        "subject": "Operating Systems (CS-503)",
        "title": "CPU Scheduling Algorithms Complete Visual Walkthrough",
        "type": "Video",
        "duration": "50 mins",
        "author": "NPTEL & Gate Smashers",
        "topic": "Process Management & CPU Scheduling",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=cpu+scheduling+algorithms+gate+smashers+round+robin",
        "description": "Solve FCFS, SJF, SRTF, and Round Robin Gantt charts with exact turnaround and waiting time formulas."
    },
    {
        "id": "res-os-2",
        "subject": "Operating Systems (CS-503)",
        "title": "Peterson's Solution, Semaphores & Mutex Deep Dive",
        "type": "Notes",
        "pages": "22 Pages PDF",
        "author": "OS Engineering Group",
        "topic": "Process Synchronization & Concurrency",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=process+synchronization+semaphores+peterson+algorithm+pdf",
        "description": "Rigorous proofs of mutual exclusion, progress, and bounded waiting in synchronization mechanisms."
    },
    {
        "id": "res-os-3",
        "subject": "Operating Systems (CS-503)",
        "title": "Banker's Algorithm & Resource Allocation Graph Solved Examples",
        "type": "Practice Questions",
        "problems": "25 Exam Questions",
        "author": "Prof. Silberschatz Companion",
        "topic": "Deadlocks & Avoidance Algorithms",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.youtube.com/results?search_query=bankers+algorithm+solved+example+operating+system",
        "description": "Step-by-step matrix calculation of Need matrix, Available resources, and Safety Sequences."
    },
    {
        "id": "res-os-4",
        "subject": "Operating Systems (CS-503)",
        "title": "Virtual Memory, Paging & Page Replacement Algorithms",
        "type": "PDF Cheat Sheet",
        "pages": "6 Pages Quick Ref",
        "author": "StudySync Academic Team",
        "topic": "Memory Management & Virtual Memory",
        "difficulty": "Intermediate",
        "rating": 4.7,
        "link": "https://www.google.com/search?q=virtual+memory+paging+tlb+page+replacement+cheat+sheet",
        "description": "Comparison tables for FIFO, LRU, Optimal page faults and TLB hit/miss address translations."
    },

    # COMPUTER NETWORKS
    {
        "id": "res-cn-1",
        "subject": "Computer Networks (CS-502)",
        "title": "Subnetting & CIDR Mastery in 30 Minutes",
        "type": "Video",
        "duration": "32 mins",
        "author": "NetworkChuck & Professor Messer",
        "topic": "Network Layer & Routing Protocols",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=subnetting+mastery+cidr+notation+fast+math",
        "description": "Instant mental math techniques to compute network IDs, broadcast IPs, and usable host counts."
    },
    {
        "id": "res-cn-2",
        "subject": "Computer Networks (CS-502)",
        "title": "TCP 3-Way Handshake & Congestion Control Mechanics",
        "type": "Notes",
        "pages": "16 Pages PDF",
        "author": "Internet Protocol Working Group",
        "topic": "Transport Layer & TCP Congestion Control",
        "difficulty": "Hard",
        "rating": 4.8,
        "link": "https://www.google.com/search?q=tcp+3+way+handshake+congestion+control+slow+start+pdf",
        "description": "State machines for SYN/ACK sequences, slow start threshold doubling, and fast retransmit triggers."
    },
    {
        "id": "res-cn-3",
        "subject": "Computer Networks (CS-502)",
        "title": "Dijkstra vs Bellman-Ford Routing Protocols Practice Sheet",
        "type": "Practice Questions",
        "problems": "20 Problems",
        "author": "Kurose & Ross Problem Lab",
        "topic": "Network Layer & Routing Protocols",
        "difficulty": "Intermediate",
        "rating": 4.7,
        "link": "https://www.youtube.com/results?search_query=dijkstra+bellman+ford+distance+vector+routing+gate",
        "description": "Routing table convergence problems and count-to-infinity split horizon solutions."
    },

    # MACHINE LEARNING
    {
        "id": "res-ml-1",
        "subject": "Machine Learning & AI (CS-601)",
        "title": "Neural Networks & Backpropagation from Scratch",
        "type": "Video",
        "duration": "60 mins",
        "author": "3Blue1Brown / Andrej Karpathy",
        "topic": "Deep Learning & Neural Networks",
        "difficulty": "Hard",
        "rating": 5.0,
        "link": "https://www.youtube.com/results?search_query=neural+networks+backpropagation+calculus+3blue1brown",
        "description": "Intuitive geometric and calculus visualization of gradient descent and weight update chain rules."
    },
    {
        "id": "res-ml-2",
        "subject": "Machine Learning & AI (CS-601)",
        "title": "Classification Metrics & ROC-AUC Curves Handbook",
        "type": "PDF Cheat Sheet",
        "pages": "8 Pages",
        "author": "AI Research Standards",
        "topic": "Model Evaluation & Validation Metrics",
        "difficulty": "Intermediate",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=confusion+matrix+precision+recall+roc+auc+cheat+sheet+pdf",
        "description": "Clear formulas for precision, recall, specificity, F1, and cost-benefit trade-offs."
    },

    # DATA STRUCTURES & ALGORITHMS
    {
        "id": "res-dsa-1",
        "subject": "Data Structures & Algorithms (CS-301)",
        "title": "Graph Traversal & Dijkstra Shortest Path Patterns",
        "type": "Video",
        "duration": "48 mins",
        "author": "William Fiset / Abdul Bari",
        "topic": "Graph Algorithms & Shortest Paths",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.youtube.com/results?search_query=dijkstra+algorithm+abdul+bari+graph+theory",
        "description": "Animated trace of adjacency list representations and priority queue state transitions."
    },
    {
        "id": "res-dsa-2",
        "subject": "Data Structures & Algorithms (CS-301)",
        "title": "Dynamic Programming Patterns: Knapsack, LCS & Interval Trees",
        "type": "Notes",
        "pages": "30 Pages",
        "author": "Competitive Programming Lab",
        "topic": "Dynamic Programming & Greedy Approaches",
        "difficulty": "Hard",
        "rating": 4.9,
        "link": "https://www.google.com/search?q=dynamic+programming+patterns+knapsack+lcs+pdf+cheat+sheet",
        "description": "State transition formulas and 2D tabulation grid shortcuts for DP interview problems."
    }
]

# -------------------------------------------------------------
# MULTI-SUBJECT ANALYTICS BENCHMARKS
# -------------------------------------------------------------

ANALYTICS_DATA = {
    "subjectMastery": [
        {"subject": "Database Management Systems (CS-501)", "mastery": 84, "benchmark": 70},
        {"subject": "Operating Systems (CS-503)", "mastery": 79, "benchmark": 72},
        {"subject": "Computer Networks (CS-502)", "mastery": 76, "benchmark": 68},
        {"subject": "Machine Learning & AI (CS-601)", "mastery": 82, "benchmark": 75},
        {"subject": "Data Structures & Algorithms (CS-301)", "mastery": 74, "benchmark": 70}
    ],
    "progressTrend": [
        {"week": "W1", "readiness": 48, "target": 60, "studyHours": 14},
        {"week": "W2", "readiness": 58, "target": 68, "studyHours": 18},
        {"week": "W3", "readiness": 70, "target": 75, "studyHours": 22},
        {"week": "W4", "readiness": 84, "target": 80, "studyHours": 20}
    ],
    "topicPerformance": [
        {"topic": "Process Scheduling", "score": 88, "classAvg": 72},
        {"topic": "Semaphores & Locks", "score": 42, "classAvg": 55},
        {"topic": "Banker's Deadlocks", "score": 38, "classAvg": 50},
        {"topic": "Virtual Memory Paging", "score": 65, "classAvg": 60},
        {"topic": "Storage & Inodes", "score": 85, "classAvg": 74}
    ],
    "quizScores": [
        {"quiz": "Assessment 1", "score": 90, "date": "Oct 04"},
        {"quiz": "Assessment 2", "score": 92, "date": "Oct 08"},
        {"quiz": "Assessment 3", "score": 85, "date": "Oct 11"},
        {"quiz": "Diagnostic Drill", "score": 40, "date": "Oct 14"},
        {"quiz": "Re-Evaluation Sprint", "score": 84, "date": "Oct 18"}
    ]
}
