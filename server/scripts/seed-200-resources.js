const path = require('path');
const fs = require('fs');
const pool = require('../src/db');
const { CATEGORIES_DATA, generateShowcasePng, UPLOADS_DIR } = require('./categories-config');

// Helper to build 10 resources per category (200 total)
const ALL_RESOURCES = [
  // 1. Computer Science & Programming
  {
    category: 'Computer Science & Programming',
    items: [
      {
        title: 'Harvard CS50: Introduction to Computer Science',
        description: 'An intellectual enterprise introducing the fundamentals of computing and the art of programming. Covers computational thinking, algorithmic efficiency, memory allocation in C, and building web applications with Python and SQL.',
        link: 'https://www.youtube.com/watch?v=8mAITcNt710',
        type: 'video', status: 'published'
      },
      {
        title: 'Python for Beginners: Full University Course',
        description: 'Comprehensive 4-hour lecture series introducing variables, data structures, conditional control flows, functions, and object-oriented programming in Python 3. Includes interactive coding exercises and debugging techniques.',
        link: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
        type: 'video', status: 'published'
      },
      {
        title: 'Crash Course Computer Science: Complete Series',
        description: 'A complete historical and conceptual journey from early binary punch cards and Boolean logic gates up through modern CPU architectures, instruction sets, and compiler theory.',
        link: 'https://www.youtube.com/watch?v=tpIctyqH29Q',
        type: 'video', status: 'published'
      },
      {
        title: 'MIT 6.0001: Introduction to Computational Thinking',
        description: 'Official MIT OpenCourseWare lecture series focused on problem-solving with Python. Covers asymptotic analysis, bisection search, recursion, object-oriented design, and simulation modeling.',
        link: 'https://www.youtube.com/watch?v=nykOeWgQcHM',
        type: 'video', status: 'published'
      },
      {
        title: 'Java Programming Masterclass & OOP Patterns',
        description: 'In-depth tutorial explaining class hierarchies, polymorphism, interfaces, exceptions, abstract classes, and JVM garbage collection mechanisms for software development.',
        link: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
        type: 'video', status: 'published'
      },
      {
        title: 'Official Python 3 Documentation & Language Reference',
        description: 'The definitive standard documentation covering the Python grammar specification, built-in types, standard library modules, memory management, and execution model.',
        link: 'https://docs.python.org/3/tutorial/index.html',
        type: 'document', status: 'published'
      },
      {
        title: 'MDN Web Docs: JavaScript Fundamentals & Reference',
        description: 'Authoritative guide to modern ECMAScript standards, asynchronous promises, closures, prototypal inheritance, and event loop mechanics with interactive examples.',
        link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        type: 'document', status: 'published'
      },
      {
        title: 'C Programming Reference Manual & Standard Library',
        description: 'Low-level manual detailing pointer arithmetic, stack versus heap memory layout, struct alignment, standard library functions, and preprocessor directives.',
        link: 'https://en.cppreference.com/w/c',
        type: 'document', status: 'published'
      },
      {
        title: 'Clean Code & Refactoring Guidelines (Draft Notes)',
        description: 'Summary handbook on SOLID design principles, unit testing strategies, descriptive naming conventions, and reducing cognitive complexity in production codebases.',
        link: 'https://refactoring.guru/refactoring/smells',
        type: 'document', status: 'draft'
      },
      {
        title: 'The Rust Programming Language Book',
        description: 'Official book exploring memory safety without garbage collection, borrow checking, ownership semantics, lifetime annotations, and concurrency primitives.',
        link: 'https://doc.rust-lang.org/book/',
        type: 'document', status: 'published'
      }
    ]
  },

  // 2. Mathematics & Calculus
  {
    category: 'Mathematics & Calculus',
    items: [
      {
        title: 'Essence of Calculus: Visual Intuition by 3Blue1Brown',
        description: 'Award-winning visual series illuminating derivatives, integrals, Taylor series, and the fundamental theorem of calculus through geometric transformations and rate of change.',
        link: 'https://www.youtube.com/watch?v=WUvTyaaNkzM',
        type: 'video', status: 'published'
      },
      {
        title: 'MIT 18.01: Single Variable Calculus Lectures',
        description: 'Full semester MIT course covering differentiation rules, chain rule, implicit differentiation, Riemann sums, integration by parts, and applications to area and volume.',
        link: 'https://www.youtube.com/watch?v=7K1sB05pE0A',
        type: 'video', status: 'published'
      },
      {
        title: 'Essence of Linear Algebra: Vectors and Transformations',
        description: 'Visual walkthrough of matrix operations, determinants, change of basis, eigenvectors, eigenvalues, and dot/cross products in multidimensional coordinate systems.',
        link: 'https://www.youtube.com/watch?v=fNk_zzaMoSs',
        type: 'video', status: 'published'
      },
      {
        title: 'Professor Leonard: Calculus II Full Course',
        description: 'Renowned university lecture series exploring infinite sequences, convergence tests, power series, polar coordinates, and parametric equations with worked exam problems.',
        link: 'https://www.youtube.com/watch?v=H9eCT6f_Ftw',
        type: 'video', status: 'published'
      },
      {
        title: 'Multivariable Calculus: Gradients & Directional Derivatives',
        description: 'Visual explanation of partial derivatives, vector fields, double/triple integrals, Green theorem, Stokes theorem, and divergence for engineering physics.',
        link: 'https://www.youtube.com/watch?v=TrcCbdWwCBc',
        type: 'video', status: 'published'
      },
      {
        title: 'Paul\'s Online Math Notes: Calculus III & Differential Equations',
        description: 'Exhaustive university tutorial notes containing step-by-step proofs, formulas, worked example problems, and cheat sheets for multivariable calculus.',
        link: 'https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx',
        type: 'document', status: 'published'
      },
      {
        title: 'Linear Algebra and Its Applications: MIT Study Guide',
        description: 'Complete syllabus breakdown covering vector spaces, null spaces, rank-nullity theorem, orthogonal projections, and Singular Value Decomposition (SVD).',
        link: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        type: 'document', status: 'published'
      },
      {
        title: 'Formula Cheat Sheet: Derivatives, Integrals & Series',
        description: 'Quick-reference formula table detailing trigonometric substitutions, Laplace transforms, Taylor expansions, and common integral tables for midterm exams.',
        link: 'https://tutorial.math.lamar.edu/pdf/Calculus_Cheat_Sheet_All.pdf',
        type: 'document', status: 'published'
      },
      {
        title: 'Discrete Mathematics Proofs & Graph Theory Guide',
        description: 'Academic notes on mathematical induction, propositional logic, relations, modular arithmetic, bipartite graphs, and Eulerian path algorithms.',
        link: 'https://discrete.openmathbooks.org/dmoi3.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Differential Equations Solutions Cheatsheet (Draft)',
        description: 'Working draft summarizing first-order separable equations, integrating factors, second-order linear homogeneous ODEs with constant coefficients.',
        link: 'https://tutorial.math.lamar.edu/Classes/DE/DE.aspx',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 3. Artificial Intelligence & Machine Learning
  {
    category: 'Artificial Intelligence & Machine Learning',
    items: [
      {
        title: 'Neural Networks and Deep Learning by 3Blue1Brown',
        description: 'Step-by-step visual exploration of how multilayer perceptrons learn, how gradient descent optimizes cost functions, and how backpropagation uses calculus chain rule.',
        link: 'https://www.youtube.com/watch?v=aircAruvnKk',
        type: 'video', status: 'published'
      },
      {
        title: 'Stanford CS229: Machine Learning with Andrew Ng',
        description: 'The foundation university course covering linear regression, logistic regression, SVMs, kernel methods, clustering, PCA, and reinforcement learning principles.',
        link: 'https://www.youtube.com/watch?v=jGwO_UgTS7I',
        type: 'video', status: 'published'
      },
      {
        title: 'Transformer Neural Networks Explained Visually',
        description: 'Deep dive into attention mechanisms, self-attention query-key-value vectors, positional encodings, and encoder-decoder stacks that power modern LLMs.',
        link: 'https://www.youtube.com/watch?v=wjZofJX0v4U',
        type: 'video', status: 'published'
      },
      {
        title: 'StatQuest: Machine Learning Fundamentals',
        description: 'Clear, bite-sized visual explanations of decision trees, random forests, ROC curves, cross-validation, and bias-variance tradeoff without unnecessary jargon.',
        link: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI',
        type: 'video', status: 'published'
      },
      {
        title: 'Fast.ai: Practical Deep Learning for Coders',
        description: 'Top-down hands-on course training state-of-the-art computer vision and NLP models using PyTorch, transfer learning, and modern optimization techniques.',
        link: 'https://www.youtube.com/watch?v=8SF_h3xF3cE',
        type: 'video', status: 'published'
      },
      {
        title: 'PyTorch Official Tutorials & Deep Learning Documentation',
        description: 'Official guide demonstrating tensor computations, automatic differentiation (autograd), building custom neural network layers, and distributed model training.',
        link: 'https://pytorch.org/tutorials/',
        type: 'document', status: 'published'
      },
      {
        title: 'Scikit-Learn Machine Learning Architecture & Guide',
        description: 'Comprehensive documentation on supervised and unsupervised algorithms, pipeline creation, hyperparameter tuning via GridSearchCV, and evaluation metrics.',
        link: 'https://scikit-learn.org/stable/user_guide.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Attention Is All You Need: Original Paper Review',
        description: 'Academic study notes on the seminal Vaswani et al. paper introducing the Transformer model, multi-head attention equations, and translation benchmark metrics.',
        link: 'https://arxiv.org/abs/1706.03762',
        type: 'document', status: 'published'
      },
      {
        title: 'Deep Learning Book by Ian Goodfellow & Yoshua Bengio',
        description: 'The definitive theoretical textbook covering linear algebra foundations, probability distributions, regularization, autoencoders, and generative models.',
        link: 'https://www.deeplearningbook.org/',
        type: 'document', status: 'published'
      },
      {
        title: 'LLM Prompt Engineering & RAG Patterns (Draft)',
        description: 'Student research notes summarizing Retrieval-Augmented Generation, vector embeddings, cosine similarity search, and few-shot prompt formulation.',
        link: 'https://www.promptingguide.ai/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 4. Web & Frontend Development
  {
    category: 'Web & Frontend Development',
    items: [
      {
        title: 'React 18 Crash Course & Hooks Masterclass',
        description: 'Learn modern React with useState, useEffect, useRef, useContext, and custom hooks. Covers state management, component lifecycles, and API integration.',
        link: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8',
        type: 'video', status: 'published'
      },
      {
        title: 'Modern CSS & Flexbox/Grid Full Course',
        description: 'Comprehensive walkthrough of responsive web layouts, CSS Grid areas, Flexbox alignment, CSS variables, transitions, and accessible UI development.',
        link: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
        type: 'video', status: 'published'
      },
      {
        title: 'TypeScript in 100 Seconds & Full Beginner Course',
        description: 'Quick visual summary of static typing in JavaScript followed by detailed coverage of interfaces, generics, union types, and compiler configurations.',
        link: 'https://www.youtube.com/watch?v=zQnBQ4tB3ZA',
        type: 'video', status: 'published'
      },
      {
        title: 'Building Fullstack Apps with Next.js and Tailwind',
        description: 'End-to-end tutorial exploring App Router, Server Components, Server Actions, Client Components, dynamic routing, and SEO optimization in Next.js.',
        link: 'https://www.youtube.com/watch?v=wm5gMKuwSYk',
        type: 'video', status: 'published'
      },
      {
        title: 'Web Security: XSS, CSRF, and CORS Explained',
        description: 'Crucial cybersecurity overview for web developers explaining cross-site scripting attack vectors, CSRF tokens, Content Security Policy (CSP), and same-origin policy.',
        link: 'https://www.youtube.com/watch?v=EBOyMsnB9K8',
        type: 'video', status: 'published'
      },
      {
        title: 'React Official Documentation (react.dev)',
        description: 'The official interactive React documentation explaining components, props, state preservation, pure functions, escape hatches, and rendering cycles.',
        link: 'https://react.dev/learn',
        type: 'document', status: 'published'
      },
      {
        title: 'MDN Web Docs: HTML5 & Semantic Elements',
        description: 'Reference handbook covering accessible DOM hierarchy, ARIA roles, form validation attributes, and multimedia canvas elements for web interfaces.',
        link: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
        type: 'document', status: 'published'
      },
      {
        title: 'Tailwind CSS Utility-First Framework Docs',
        description: 'Official reference guide for utility classes, custom theme tokens, responsive breakpoints, dark mode variants, and JIT compiler optimizations.',
        link: 'https://tailwindcss.com/docs',
        type: 'document', status: 'published'
      },
      {
        title: 'W3C Web Content Accessibility Guidelines (WCAG 2.1)',
        description: 'Essential compliance checklist detailing color contrast ratios, keyboard navigation accessibility, screen reader announcements, and semantic markup.',
        link: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
        type: 'document', status: 'published'
      },
      {
        title: 'Vite Build Tool & Modern Bundler Guide (Draft)',
        description: 'Study notes on native ES modules, hot module replacement (HMR), Rollup bundling configurations, and proxy routing in Vite development servers.',
        link: 'https://vitejs.dev/guide/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 5. Data Science & Analytics
  {
    category: 'Data Science & Analytics',
    items: [
      {
        title: 'Python Pandas & NumPy Full Data Analysis Course',
        description: 'Learn data wrangling, DataFrame manipulations, slicing, filtering, grouping with groupby, handling null values, and vectorized matrix computations.',
        link: 'https://www.youtube.com/watch?v=vmEHCJofslg',
        type: 'video', status: 'published'
      },
      {
        title: 'Data Visualization with Matplotlib and Seaborn',
        description: 'Master plotting statistical distributions, heatmaps, box plots, pair plots, scatter matrices, and customizing publication-ready academic figures.',
        link: 'https://www.youtube.com/watch?v=UO98lJQ3QGI',
        type: 'video', status: 'published'
      },
      {
        title: 'Harvard CS109: Data Science Lecture Series',
        description: 'University curriculum covering experimental design, statistical hypothesis testing, A/B tests, exploratory data analysis, and predictive modeling.',
        link: 'https://www.youtube.com/watch?v=NnF28t3yHk8',
        type: 'video', status: 'published'
      },
      {
        title: 'SQL for Data Analysis: Aggregations & Window Functions',
        description: 'Hands-on tutorial solving analytics interview questions using PARTITION BY, RANK, DENSE_RANK, LAG, LEAD, and common table expressions (CTEs).',
        link: 'https://www.youtube.com/watch?v=W3hCX9Z0U3k',
        type: 'video', status: 'published'
      },
      {
        title: 'Feature Engineering & Data Cleaning Techniques',
        description: 'Practical guide to dealing with outliers, one-hot encoding, ordinal scaling, standard scaling, imputation strategies, and dimension reduction.',
        link: 'https://www.youtube.com/watch?v=F0p83p3g_9I',
        type: 'video', status: 'published'
      },
      {
        title: 'Pandas Official User Guide & API Reference',
        description: 'Comprehensive manual detailing time series manipulation, multi-indexing, merging datasets, pivot tables, and efficient memory usage strategies.',
        link: 'https://pandas.pydata.org/docs/user_guide/index.html',
        type: 'document', status: 'published'
      },
      {
        title: 'NumPy Quickstart & Array Programming Reference',
        description: 'Official tutorial on N-dimensional arrays, broadcasting rules, matrix multiplication, indexing strides, and Fourier transform utilities.',
        link: 'https://numpy.org/doc/stable/user/quickstart.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Exploratory Data Analysis (EDA) Cheatsheet & Checklist',
        description: 'Structured guide outlining standard EDA workflows: checking distributions, skewness, correlation matrices, and missing value indicators.',
        link: 'https://towardsdatascience.com/exploratory-data-analysis-eda-cheat-sheet',
        type: 'document', status: 'published'
      },
      {
        title: 'R for Data Science by Hadley Wickham',
        description: 'Free online book detailing tidyverse conventions, data transformations with dplyr, ggplot2 graphics, and reproducible R Markdown reports.',
        link: 'https://r4ds.hadley.nz/',
        type: 'document', status: 'published'
      },
      {
        title: 'Statistical Hypothesis Testing Reference Sheet (Draft)',
        description: 'Concise summary of Student t-tests, ANOVA, Chi-square independence tests, p-values, null hypothesis rejection criteria, and type I/II errors.',
        link: 'https://www.scribbr.com/statistics/statistical-tests/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 6. Computer Systems & Architecture
  {
    category: 'Computer Systems & Architecture',
    items: [
      {
        title: 'How Computers Work: CPU, RAM and Motherboard',
        description: 'A visual walkthrough of the von Neumann architecture, ALU operations, register files, instruction fetch-decode-execute cycle, and system bus mechanics.',
        link: 'https://www.youtube.com/watch?v=cNN_tTXABUA',
        type: 'video', status: 'published'
      },
      {
        title: 'Carnegie Mellon 15-213: Introduction to Computer Systems',
        description: 'World-renowned CS:APP course covering machine-level code representations, processor architecture, memory hierarchy, cache optimization, and virtual memory.',
        link: 'https://www.youtube.com/watch?v=75W8V0lV_lU',
        type: 'video', status: 'published'
      },
      {
        title: 'Pipelining, Hazards, and Branch Prediction Explained',
        description: 'Detailed analysis of 5-stage RISC processor pipelines, structural hazards, data forwarding, stalling, and dynamic branch prediction algorithms.',
        link: 'https://www.youtube.com/watch?v=sI9fsqK5_F8',
        type: 'video', status: 'published'
      },
      {
        title: 'ARM vs x86 Architecture Differences in 10 Minutes',
        description: 'Clear comparison of Reduced Instruction Set Computer (RISC) versus Complex Instruction Set Computer (CISC) design philosophies, power efficiency, and micro-ops.',
        link: 'https://www.youtube.com/watch?v=y3nFwE_3m_c',
        type: 'video', status: 'published'
      },
      {
        title: 'Virtual Memory & Paging: Operating Systems Core',
        description: 'Visual breakdown of page tables, translation lookaside buffers (TLB), multi-level paging, page faults, and physical frame allocation in memory controllers.',
        link: 'https://www.youtube.com/watch?v=qcBIvnQt0Bw',
        type: 'video', status: 'published'
      },
      {
        title: 'Computer Systems: A Programmer\'s Perspective (CS:APP)',
        description: 'Comprehensive study guide to bits, bytes, integer representations, floating-point IEEE 754, assembly instructions, linking, and exceptional control flow.',
        link: 'http://csapp.cs.cmu.edu/',
        type: 'document', status: 'published'
      },
      {
        title: 'RISC-V Instruction Set Architecture Manual',
        description: 'The open architecture reference describing the base integer ISA (RV32I/RV64I), register conventions, instruction formats, and control/status registers.',
        link: 'https://riscv.org/technical/specifications/',
        type: 'document', status: 'published'
      },
      {
        title: 'Cache Memory Hierarchy & Performance Optimization Guide',
        description: 'Technical notes explaining L1/L2/L3 cache placement policies, direct-mapped vs set-associative caches, write-through vs write-back, and spatial locality.',
        link: 'https://www.cs.cornell.edu/courses/cs3410/2019sp/schedule/',
        type: 'document', status: 'published'
      },
      {
        title: 'x86-64 Assembly Language Cheatsheet & Calling Conventions',
        description: 'Summary reference table of general-purpose registers (%rax, %rsp, %rdi), argument passing registers, stack frame setup, and common jump opcodes.',
        link: 'https://www.cs.cmu.edu/~fp/courses/15213-s07/misc/asm64-handout.pdf',
        type: 'document', status: 'published'
      },
      {
        title: 'Memory Consistency Models & Cache Coherence (Draft)',
        description: 'Student study notes explaining MESI protocol, bus snooping, false sharing, atomic memory barriers, and sequential consistency guarantees.',
        link: 'https://en.wikipedia.org/wiki/MESI_protocol',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 7. Cybersecurity & Cryptography
  {
    category: 'Cybersecurity & Cryptography',
    items: [
      {
        title: 'Cryptography Course: Symmetric and Asymmetric Ciphers',
        description: 'Explore the mathematical foundations of encryption: AES block ciphers, DES history, RSA public-key cryptosystems, and Diffie-Hellman key exchange protocols.',
        link: 'https://www.youtube.com/watch?v=2aHkqB2-46k',
        type: 'video', status: 'published'
      },
      {
        title: 'OWASP Top 10 Web Vulnerabilities Explained with Demos',
        description: 'Clear walkthrough of SQL injection, broken authentication, sensitive data exposure, security misconfigurations, and cross-site scripting (XSS) prevention.',
        link: 'https://www.youtube.com/watch?v=t7Trp_Q0y6E',
        type: 'video', status: 'published'
      },
      {
        title: 'How Public Key Encryption Works: RSA Algorithm',
        description: 'Visual mathematical breakdown of modular exponentiation, prime factorization hardness, Euler totient function, and digital signatures.',
        link: 'https://www.youtube.com/watch?v=4zahvcJ9glg',
        type: 'video', status: 'published'
      },
      {
        title: 'Network Penetration Testing Full Course',
        description: 'Hands-on practical training covering reconnaissance with Nmap, vulnerability scanning, password cracking with hashcat, privilege escalation, and lateral movement.',
        link: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE',
        type: 'video', status: 'published'
      },
      {
        title: 'Hash Functions Explained: SHA-256 and MD5',
        description: 'Learn one-way cryptographic hashing properties: pre-image resistance, collision resistance, the avalanche effect, and HMAC message authentication codes.',
        link: 'https://www.youtube.com/watch?v=b4b8ktEV4Bg',
        type: 'video', status: 'published'
      },
      {
        title: 'OWASP Top 10 Official Security Guidelines',
        description: 'The industry-standard document cataloging critical web application security risks with remediation best practices and code examples.',
        link: 'https://owasp.org/www-project-top-ten/',
        type: 'document', status: 'published'
      },
      {
        title: 'NIST Special Publication 800-63B: Digital Identity Guidelines',
        description: 'Official US government guidelines for authentication assurance, password complexity policies, multi-factor authentication (MFA), and session management.',
        link: 'https://pages.nist.gov/800-63-3/sp800-63b.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Practical Cryptography for Developers Handbook',
        description: 'Free developer guide covering cryptographic algorithms, secure random number generators (CSPRNG), key derivation functions (PBKDF2, bcrypt, Argon2).',
        link: 'https://cryptobook.nakov.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'Linux Security & System Hardening Checklist',
        description: 'Essential server security guide covering SSH key management, firewall setup with UFW, fail2ban configuration, and least-privilege user permissions.',
        link: 'https://www.cisecurity.org/benchmark/ubuntu_linux',
        type: 'document', status: 'published'
      },
      {
        title: 'Zero Trust Architecture Principles & Notes (Draft)',
        description: 'Summary notes on identity-based perimeter security, micro-segmentation, continuous authentication, and mutual TLS encryption within private clouds.',
        link: 'https://csrc.nist.gov/publications/detail/sp/800-207/final',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 8. Database Systems & SQL
  {
    category: 'Database Systems & SQL',
    items: [
      {
        title: 'Database Design & Relational Modeling Course',
        description: 'Learn entity-relationship diagrams (ERDs), primary keys, foreign keys, one-to-many relationships, many-to-many junction tables, and normalization forms (1NF, 2NF, 3NF).',
        link: 'https://www.youtube.com/watch?v=ztHopE5Wnpc',
        type: 'video', status: 'published'
      },
      {
        title: 'Carnegie Mellon 15-445: Database Systems Lectures',
        description: 'Top university course on relational database internals: B+ Tree index structures, buffer pool managers, concurrency control, write-ahead logging (WAL), and query execution.',
        link: 'https://www.youtube.com/watch?v=uikbt_Z4uLM',
        type: 'video', status: 'published'
      },
      {
        title: 'SQL Indexing and Query Performance Tuning',
        description: 'Practical guide to explaining EXPLAIN outputs, index selectivity, covering indexes, clustered vs secondary indexes, and eliminating costly full table scans.',
        link: 'https://www.youtube.com/watch?v=HubezKbFL7E',
        type: 'video', status: 'published'
      },
      {
        title: 'ACID Transactions & Isolation Levels in MySQL/PostgreSQL',
        description: 'Understand Atomicity, Consistency, Isolation, and Durability, along with read uncommitted, read committed, repeatable read, and serializable anomaly trade-offs.',
        link: 'https://www.youtube.com/watch?v=pomxJODecUQ',
        type: 'video', status: 'published'
      },
      {
        title: 'NoSQL vs SQL: MongoDB, Redis, and Relational DBs',
        description: 'Compare document stores, key-value caches, graph databases, and traditional relational databases, evaluating CAP theorem trade-offs and read/write access patterns.',
        link: 'https://www.youtube.com/watch?v=ZS_kXvOeQ5Y',
        type: 'video', status: 'published'
      },
      {
        title: 'PostgreSQL Official Documentation & Manual',
        description: 'The definitive manual covering SQL syntax, advanced data types (JSONB, UUID, Arrays), window functions, indexing options, and transaction locking mechanisms.',
        link: 'https://www.postgresql.org/docs/current/',
        type: 'document', status: 'published'
      },
      {
        title: 'MySQL 8.0 Reference Manual: Storage Engines & Indexes',
        description: 'In-depth documentation of InnoDB architecture, undo logs, redo logs, deadlock detection, row-level locking, and replication strategies.',
        link: 'https://dev.mysql.com/doc/refman/8.0/en/',
        type: 'document', status: 'published'
      },
      {
        title: 'Database Normalization Cheatsheet: 1NF to BCNF',
        description: 'Quick-reference rules for eliminating repeating groups, partial key dependencies, and transitive functional dependencies with worked normalization examples.',
        link: 'https://www.guru99.com/database-normalization.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Use The Index, Luke! A Guide to Database Performance',
        description: 'Widely praised handbook explaining the internal mechanics of indexing algorithms, multi-column indexes, and how query planners choose index paths.',
        link: 'https://use-the-index-luke.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'Sharding & Horizontal Partitioning Strategies (Draft)',
        description: 'Notes on range-based sharding, hash-based sharding, directory services, cross-shard joins, and eventual consistency in distributed database clusters.',
        link: 'https://en.wikipedia.org/wiki/Shard_(database_architecture)',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 9. Physics & Mechanics
  {
    category: 'Physics & Mechanics',
    items: [
      {
        title: 'Classical Mechanics: MIT Physics I Course',
        description: 'Prof. Walter Lewin famed lectures covering Newton laws, momentum conservation, kinetic and potential energy, rotational motion, and angular momentum.',
        link: 'https://www.youtube.com/watch?v=wWnfJ0-xXRE',
        type: 'video', status: 'published'
      },
      {
        title: 'Electromagnetism & Maxwell Equations: Complete Course',
        description: 'Comprehensive university lectures exploring Coulomb law, electric field flux, Gauss law, Ampere law, Faraday induction, and electromagnetic wave propagation.',
        link: 'https://www.youtube.com/watch?v=3ocnzb8f3bY',
        type: 'video', status: 'published'
      },
      {
        title: 'Quantum Mechanics Visualized: Wave-Particle Duality',
        description: 'Clear graphical animations detailing the double-slit experiment, de Broglie wavelength, Heisenberg uncertainty principle, and Schrödinger wave equation.',
        link: 'https://www.youtube.com/watch?v=Usu9xZfabPM',
        type: 'video', status: 'published'
      },
      {
        title: 'Thermodynamics: Heat, Entropy, and the Laws of Physics',
        description: 'Explore thermal equilibrium, PV diagrams, Carnot heat engines, enthalpy, internal energy, and the irreversible increase of entropy in closed systems.',
        link: 'https://www.youtube.com/watch?v=NYGI1lZkNvw',
        type: 'video', status: 'published'
      },
      {
        title: 'Special Relativity: Time Dilation & Spacetime Diagrams',
        description: 'Visual introduction to Einstein thought experiments, constancy of speed of light, Lorentz transformations, length contraction, and relativistic mass-energy equivalence.',
        link: 'https://www.youtube.com/watch?v=msVuCEs8Ydo',
        type: 'video', status: 'published'
      },
      {
        title: 'Feynman Lectures on Physics (Online Edition)',
        description: 'The legendary Caltech physics lectures published online by Caltech. Covers mechanics, radiation, thermodynamics, and the quantum behavior of matter.',
        link: 'https://www.feynmanlectures.caltech.edu/',
        type: 'document', status: 'published'
      },
      {
        title: 'Physics Formula Sheet: Mechanics & Kinematics',
        description: 'Standard formula sheet containing equations of motion, centripetal acceleration, Hooke law for springs, gravitational potential energy, and moment of inertia.',
        link: 'https://www.physics.gatech.edu/academics/undergraduate/formula-sheets',
        type: 'document', status: 'published'
      },
      {
        title: 'PhET Interactive Science Simulations Repository',
        description: 'Interactive educational simulations by University of Colorado Boulder for exploring projectile motion, circuit construction, and photoelectric effect.',
        link: 'https://phet.colorado.edu/',
        type: 'document', status: 'published'
      },
      {
        title: 'MIT OpenCourseWare: Physics II Electricity and Magnetism',
        description: 'Curriculum notes with problem sets and exam solutions covering electric dipole moments, Biot-Savart law, inductance, and AC resonant circuits.',
        link: 'https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/',
        type: 'document', status: 'published'
      },
      {
        title: 'Fluid Dynamics & Bernoulli Equation Notes (Draft)',
        description: 'Study notes reviewing laminar flow, Reynolds number, Navier-Stokes simplified approximations, continuity equation, and lift on airfoils.',
        link: 'https://en.wikipedia.org/wiki/Bernoulli%27s_principle',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 10. Chemistry & Molecular Biology
  {
    category: 'Chemistry & Molecular Biology',
    items: [
      {
        title: 'Organic Chemistry Reactions & Mechanisms Masterclass',
        description: 'Detailed walkthrough of SN1, SN2, E1, and E2 mechanisms, carbocation stability, nucleophilic attack, stereocenters, and stereochemistry R/S configurations.',
        link: 'https://www.youtube.com/watch?v=e3gK1YJ0_lU',
        type: 'video', status: 'published'
      },
      {
        title: 'General Chemistry 1: Full University Lecture Course',
        description: 'Complete syllabus covering atomic structure, periodic trends, electronegativity, stoichiometry calculations, molarity, gas laws, and thermochemistry.',
        link: 'https://www.youtube.com/watch?v=bka20Q9TN6M',
        type: 'video', status: 'published'
      },
      {
        title: 'DNA Replication, Transcription and Translation Explained',
        description: 'High-definition 3D molecular animation showing DNA helicase, polymerase proofreading, mRNA splicing, tRNA codon pairing, and ribosome protein synthesis.',
        link: 'https://www.youtube.com/watch?v=8kK2zwjRV0M',
        type: 'video', status: 'published'
      },
      {
        title: 'Cellular Respiration: Glycolysis to Krebs Cycle',
        description: 'Step-by-step visual tracking of glucose breakdown, NADH/FADH2 electron carriers, ATP synthase proton gradient, and oxidative phosphorylation in mitochondria.',
        link: 'https://www.youtube.com/watch?v=00jbG_cfGuQ',
        type: 'video', status: 'published'
      },
      {
        title: 'Chemical Equilibrium & Le Chatelier Principle',
        description: 'Learn how temperature, pressure, and reactant concentration shifts equilibrium states, calculating equilibrium constants (Kc, Kp) and acid dissociation (Ka).',
        link: 'https://www.youtube.com/watch?v=dIDgPReptnk',
        type: 'video', status: 'published'
      },
      {
        title: 'IUPAC Compendium of Chemical Terminology (Gold Book)',
        description: 'Official international standard reference for organic and inorganic chemical nomenclature, reaction definitions, and molecular stereochemistry.',
        link: 'https://goldbook.iupac.org/',
        type: 'document', status: 'published'
      },
      {
        title: 'PubChem: Open Chemistry Database & Compound Properties',
        description: 'National Center for Biotechnology Information database containing 3D molecular structures, bioassays, chemical safety sheets, and reaction pathways.',
        link: 'https://pubchem.ncbi.nlm.nih.gov/',
        type: 'document', status: 'published'
      },
      {
        title: 'Periodic Table Interactive & Element Properties Reference',
        description: 'Detailed properties table detailing electron configurations, ionization energies, atomic radii, oxidation states, and isotope abundances for all elements.',
        link: 'https://ptable.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'NCBI Bookshelf: Molecular Biology of the Cell',
        description: 'Online open-access edition of the classic Alberts textbook exploring cell membrane transport, signal transduction pathways, and cell cycle checkpoints.',
        link: 'https://www.ncbi.nlm.nih.gov/books/NBK21054/',
        type: 'document', status: 'published'
      },
      {
        title: 'Biochemistry Metabolic Pathways Map (Draft)',
        description: 'Study chart showing the interconnected pathways of gluconeogenesis, fatty acid beta-oxidation, urea cycle, and amino acid catabolism.',
        link: 'https://en.wikipedia.org/wiki/Metabolic_pathway',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 11. Electrical Engineering & Circuits
  {
    category: 'Electrical Engineering & Circuits',
    items: [
      {
        title: 'Electric Circuit Analysis: Node & Mesh Methods',
        description: 'Master Kirchhoff Voltage Law (KVL), Kirchhoff Current Law (KCL), node voltage analysis, mesh current loops, and solving DC circuit equations with linear systems.',
        link: 'https://www.youtube.com/watch?v=3iX0P_e3h3k',
        type: 'video', status: 'published'
      },
      {
        title: 'Operational Amplifiers (Op-Amps) Explained with Circuits',
        description: 'Comprehensive tutorial on inverting, non-inverting, summing, and differential amplifier configurations, negative feedback, virtual ground, and gain equations.',
        link: 'https://www.youtube.com/watch?v=7FYHt5XviKc',
        type: 'video', status: 'published'
      },
      {
        title: 'AC Circuits, Phasors, and Impedance Analysis',
        description: 'Understand sinusoidal steady-state analysis, complex impedance of capacitors and inductors, phasor diagrams, power factor, and resonance frequencies.',
        link: 'https://www.youtube.com/watch?v=7uU_tKz6iWk',
        type: 'video', status: 'published'
      },
      {
        title: 'Semiconductor Physics: How Transistors & Diodes Work',
        description: 'Explore P-N junctions, depletion regions, forward/reverse bias, BJT active/saturation regions, and MOSFET channel conduction for microelectronics.',
        link: 'https://www.youtube.com/watch?v=IcrBqCFLHIY',
        type: 'video', status: 'published'
      },
      {
        title: 'Digital Logic Design: Flip-Flops and State Machines',
        description: 'Learn synchronous sequential circuit design: SR, D, JK flip-flops, setup and hold times, finite state machines (Mealy/Moore models), and timing diagrams.',
        link: 'https://www.youtube.com/watch?v=l_2hPj0e_9w',
        type: 'video', status: 'published'
      },
      {
        title: 'All About Circuits: Electric Circuits Textbook & Reference',
        description: 'Extensive open-source textbook covering DC circuit theorems (Thevenin, Norton), AC impedance, filter circuits, solid-state devices, and digital circuits.',
        link: 'https://www.allaboutcircuits.com/textbook/',
        type: 'document', status: 'published'
      },
      {
        title: 'Circuit Analysis Formula Reference Sheet',
        description: 'Condensed formula sheet containing Ohm law, voltage/current divider rules, delta-wye transformations, transient response RC/RL time constants, and power formulas.',
        link: 'https://www.electronics-tutorials.ws/',
        type: 'document', status: 'published'
      },
      {
        title: 'Falstad Interactive Circuit Simulator Applet',
        description: 'Interactive web-based circuit simulator allowing real-time visual exploration of current flows, oscilloscope traces, frequency filters, and logic gates.',
        link: 'https://www.falstad.com/circuit/',
        type: 'document', status: 'published'
      },
      {
        title: 'Signals and Systems: Fourier and Laplace Transform Notes',
        description: 'Academic notes covering continuous-time signals, impulse response, convolution integrals, transfer functions, pole-zero plots, and stability analysis.',
        link: 'https://ocw.mit.edu/courses/6-007-signals-and-systems-spring-2011/',
        type: 'document', status: 'published'
      },
      {
        title: 'PCB Design Guidelines & Trace Width Calculations (Draft)',
        description: 'Practical engineering guide on copper weight, trace impedance matching, ground planes, decoupling capacitors, and IPC standards for circuit boards.',
        link: 'https://www.pcbway.com/blog/PCB_Design_Tutorial/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 12. Software Engineering & DevOps
  {
    category: 'Software Engineering & DevOps',
    items: [
      {
        title: 'Docker & Containerization Full Beginner to Pro Course',
        description: 'Learn Docker architecture: creating Dockerfiles, layer caching, multi-stage builds, port forwarding, bind mounts vs volumes, and container orchestration.',
        link: 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
        type: 'video', status: 'published'
      },
      {
        title: 'Git & GitHub Version Control Masterclass',
        description: 'Master branch workflows, three-way merge conflicts, interactive rebasing, cherry-picking, stash management, and pull request code reviews in teams.',
        link: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
        type: 'video', status: 'published'
      },
      {
        title: 'CI/CD Pipelines with GitHub Actions Explained',
        description: 'Hands-on tutorial building automated continuous integration pipelines: running linters, automated unit tests, building artifacts, and deploying to staging servers.',
        link: 'https://www.youtube.com/watch?v=R8_veQiYBjI',
        type: 'video', status: 'published'
      },
      {
        title: 'Kubernetes in 100 Seconds & Architecture Deep Dive',
        description: 'Overview of pods, replica sets, deployments, ingress controllers, config maps, secrets, and control plane nodes in production cloud clusters.',
        link: 'https://www.youtube.com/watch?v=PivpCKEiQOQ',
        type: 'video', status: 'published'
      },
      {
        title: 'Design Patterns in Software Engineering: Gang of Four',
        description: 'Visual review of creational patterns (Factory, Singleton), structural patterns (Adapter, Decorator), and behavioral patterns (Observer, Strategy).',
        link: 'https://www.youtube.com/watch?v=tv-_1er1mWI',
        type: 'video', status: 'published'
      },
      {
        title: 'Pro Git Book (Official Online Edition)',
        description: 'The authoritative guide to Git internal object models (blobs, trees, commits, tags), plumbing commands, remote tracking branches, and submodule handling.',
        link: 'https://git-scm.com/book/en/v2',
        type: 'document', status: 'published'
      },
      {
        title: 'Docker Documentation & Container Best Practices',
        description: 'Official manual on container security, non-root users, .dockerignore files, health checks, bridge networks, and docker-compose specification.',
        link: 'https://docs.docker.com/get-started/',
        type: 'document', status: 'published'
      },
      {
        title: 'The Twelve-Factor App Methodology for Cloud Software',
        description: 'The foundational architectural guide for building scalable, maintainable SaaS applications: codebase tracking, explicit dependencies, config in environment.',
        link: 'https://12factor.net/',
        type: 'document', status: 'published'
      },
      {
        title: 'Refactoring Guru: Design Patterns & Catalog',
        description: 'Interactive catalog of software design patterns with structure diagrams, real-world analogies, code implementations, and applicability checklists.',
        link: 'https://refactoring.guru/design-patterns',
        type: 'document', status: 'published'
      },
      {
        title: 'Kubernetes Pod Security Standards & Policies (Draft)',
        description: 'Student guide summarizing privileged vs baseline vs restricted pod security standards, Linux capabilities, and AppArmor profiles in Kubernetes.',
        link: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 13. Algorithms & Data Structures
  {
    category: 'Algorithms & Data Structures',
    items: [
      {
        title: 'Algorithms Course by MIT 6.006: Introduction to Algorithms',
        description: 'Legendary MIT curriculum covering asymptotic notation, binary search trees, AVL trees, heapsort, shortest paths with Dijkstra, and Bellman-Ford.',
        link: 'https://www.youtube.com/watch?v=ZA-tUyM_y7s',
        type: 'video', status: 'published'
      },
      {
        title: 'Dynamic Programming: 7-Hour Masterclass with Visuals',
        description: 'Comprehensive walkthrough solving classic DP challenges: Memoization, Tabulation, Fibonacci, Grid Traveler, CanSum, BestSum, and Knapsack problems.',
        link: 'https://www.youtube.com/watch?v=oBt53YbR9Kk',
        type: 'video', status: 'published'
      },
      {
        title: 'Graph Theory Algorithms: BFS, DFS, and Minimum Spanning Trees',
        description: 'Visual representations of adjacency lists vs matrices, topological sort for DAGs, Kruskal algorithm with Disjoint-Set Union (DSU), and Prim algorithm.',
        link: 'https://www.youtube.com/watch?v=tWVWeAqZ0WU',
        type: 'video', status: 'published'
      },
      {
        title: 'Sorting Algorithms Visualized & Complexity Comparison',
        description: 'Side-by-side comparison of QuickSort pivot selection strategies, MergeSort divide-and-conquer mechanics, HeapSort, and worst-case time/space bounds.',
        link: 'https://www.youtube.com/watch?v=kPRA0W1kECg',
        type: 'video', status: 'published'
      },
      {
        title: 'Bit Manipulation Algorithms for Technical Interviews',
        description: 'Master bitwise AND, OR, XOR, NOT, left/right shifts, checking power of two, bitmasking, and counting set bits using Brian Kernighan algorithm.',
        link: 'https://www.youtube.com/watch?v=7jkIUgLC29I',
        type: 'video', status: 'published'
      },
      {
        title: 'Big-O Cheat Sheet: Time & Space Complexities',
        description: 'Essential reference chart summarizing time complexity (best, average, worst) and space complexity for all standard data structures and sorting algorithms.',
        link: 'https://www.bigocheatsheet.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'Open Data Structures: Free Online Textbook (Pat Morin)',
        description: 'Rigorous open-source computer science textbook analyzing array-based lists, doubly-linked lists, skiplists, hash tables, and red-black balanced trees.',
        link: 'https://opendatastructures.org/',
        type: 'document', status: 'published'
      },
      {
        title: 'VisuAlgo: Visualizing Data Structures and Algorithms',
        description: 'Interactive computer science animation platform demonstrating step-by-step pointers, tree rotations, recursion stacks, and network flow graphs.',
        link: 'https://visualgo.net/en',
        type: 'document', status: 'published'
      },
      {
        title: 'MIT 6.046J: Design and Analysis of Algorithms Lecture Notes',
        description: 'Advanced course notes covering amortized analysis, divide and conquer Master Theorem, van Emde Boas trees, and polynomial time reductions.',
        link: 'https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/',
        type: 'document', status: 'published'
      },
      {
        title: 'String Matching Algorithms: KMP and Rabin-Karp (Draft)',
        description: 'Technical notes on pattern searching in strings, Knuth-Morris-Pratt prefix function table, and rolling hash collisions in Rabin-Karp.',
        link: 'https://en.wikipedia.org/wiki/Knuth%E2%80%93Morris%E2%80%93Pratt_algorithm',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 14. Economics & Financial Markets
  {
    category: 'Economics & Financial Markets',
    items: [
      {
        title: 'How the Economic Machine Works by Ray Dalio',
        description: 'Legendary 30-minute visual animation explaining economic transactions, credit expansion, short-term debt cycles, long-term debt deleveraging, and central banks.',
        link: 'https://www.youtube.com/watch?v=PHe0bXAIuk8',
        type: 'video', status: 'published'
      },
      {
        title: 'Principles of Microeconomics: Supply and Demand Equilibrium',
        description: 'University lecture on market equilibrium, elasticity of demand, price ceilings/floors, consumer surplus, producer surplus, and deadweight loss.',
        link: 'https://www.youtube.com/watch?v=13JgnbVp8uI',
        type: 'video', status: 'published'
      },
      {
        title: 'Macroeconomics: GDP, Inflation, and Monetary Policy',
        description: 'Examine gross domestic product accounting methods, Consumer Price Index (CPI), unemployment metrics, open market operations, and interest rate setting.',
        link: 'https://www.youtube.com/watch?v=d8uTB5XorBw',
        type: 'video', status: 'published'
      },
      {
        title: 'Financial Markets: Yale University Course with Robert Shiller',
        description: 'Nobel laureate Robert Shiller lectures on risk management, behavioral finance, portfolio diversification, options, futures, and modern financial history.',
        link: 'https://www.youtube.com/watch?v=Wqui_ec3MGY',
        type: 'video', status: 'published'
      },
      {
        title: 'Understanding Corporate Financial Statements',
        description: 'Walkthrough of balance sheets, income statements, and cash flow statements; analyzing EBITDA, operating margins, debt-to-equity, and working capital.',
        link: 'https://www.youtube.com/watch?v=yWkK_h1j3yQ',
        type: 'video', status: 'published'
      },
      {
        title: 'Investopedia: Guide to Financial Ratios & Valuations',
        description: 'Comprehensive educational portal explaining price-to-earnings (P/E), discounted cash flow (DCF) modeling, weighted average cost of capital (WACC).',
        link: 'https://www.investopedia.com/financial-ratios-4689817',
        type: 'document', status: 'published'
      },
      {
        title: 'Federal Reserve Education: Monetary Policy Tools',
        description: 'Official US central bank resource on reserve requirements, discount window lending, interest on reserve balances (IORB), and quantitative easing.',
        link: 'https://www.federalreserve.gov/monetarypolicy.htm',
        type: 'document', status: 'published'
      },
      {
        title: 'Core Economics: The Economy (Open-Access Textbook)',
        description: 'Modern, real-world economics textbook developed by university researchers focusing on inequality, technological change, climate, and public policy.',
        link: 'https://www.core-econ.org/the-economy/',
        type: 'document', status: 'published'
      },
      {
        title: 'SEC EDGAR Database Guide for Reading 10-K Filings',
        description: 'Student reference on navigating annual corporate reports, management discussion & analysis (MD&A), notes to financial statements, and auditor reports.',
        link: 'https://www.sec.gov/edgar/searchedgar/companysearch',
        type: 'document', status: 'published'
      },
      {
        title: 'Modern Portfolio Theory & Efficient Frontier (Draft)',
        description: 'Summary formulas for expected portfolio return, covariance matrices, Sharpe ratio calculation, and Capital Asset Pricing Model (CAPM) beta derivation.',
        link: 'https://en.wikipedia.org/wiki/Modern_portfolio_theory',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 15. Business & Product Strategy
  {
    category: 'Business & Product Strategy',
    items: [
      {
        title: 'How to Build a Startup: Customer Development by Steve Blank',
        description: 'The foundation of the Lean Startup movement: customer discovery interviews, value proposition canvas, hypothesis testing, and business model iterations.',
        link: 'https://www.youtube.com/watch?v=1W_QfQx1QhE',
        type: 'video', status: 'published'
      },
      {
        title: 'Product Management Fundamentals: From Ideation to Launch',
        description: 'Learn PRD writing, roadmapping, backlog grooming, prioritizing features with RICE/MoSCoW, sprint planning, and managing cross-functional engineering teams.',
        link: 'https://www.youtube.com/watch?v=F5P47E0zQpM',
        type: 'video', status: 'published'
      },
      {
        title: 'Porter Five Forces Model Explained with Real Examples',
        description: 'Deep dive into competitive industry analysis: threat of new entrants, bargaining power of suppliers/buyers, threat of substitutes, and competitive rivalry.',
        link: 'https://www.youtube.com/watch?v=mYF2_FBCvXw',
        type: 'video', status: 'published'
      },
      {
        title: 'Agile vs Scrum vs Kanban in 10 Minutes',
        description: 'Clear comparison of Agile values, Scrum ceremonies (daily standups, sprint reviews, retrospectives), story points estimation, and WIP limits in Kanban.',
        link: 'https://www.youtube.com/watch?v=RGFx38xSj3g',
        type: 'video', status: 'published'
      },
      {
        title: 'Unit Economics: CAC, LTV, and Churn Rate Explained',
        description: 'Master software business metrics: Customer Acquisition Cost (CAC), Lifetime Value (LTV), payback period, gross margins, and net revenue retention (NRR).',
        link: 'https://www.youtube.com/watch?v=d_Z-2f2X_pA',
        type: 'video', status: 'published'
      },
      {
        title: 'The Lean Startup Methodology (Eric Ries Summary Notes)',
        description: 'Key principles of the Build-Measure-Learn feedback loop, Minimum Viable Products (MVPs), actionable metrics versus vanity metrics, and pivoting.',
        link: 'http://theleanstartup.com/principles',
        type: 'document', status: 'published'
      },
      {
        title: 'Product Requirements Document (PRD) Template & Guide',
        description: 'Standard product engineering specification template containing user personas, problem statements, user stories, acceptance criteria, and rollout plans.',
        link: 'https://www.productplan.com/learn/product-requirements-document/',
        type: 'document', status: 'published'
      },
      {
        title: 'Atlassian Agile Coach: Scrum Guide & Best Practices',
        description: 'Practical guides to sprint planning, estimating velocity, burn-down charts, user story mapping, and managing technical debt in software releases.',
        link: 'https://www.atlassian.com/agile',
        type: 'document', status: 'published'
      },
      {
        title: 'Business Model Canvas Guide by Strategyzer',
        description: 'Reference instructions for mapping key partners, key activities, value propositions, customer relationships, channels, cost structures, and revenue streams.',
        link: 'https://www.strategyzer.com/library/the-business-model-canvas',
        type: 'document', status: 'published'
      },
      {
        title: 'Growth Loops and Product-Led Growth Metrics (Draft)',
        description: 'Student research notes examining viral loops, retention cohorts, user onboarding flows, and the difference between marketing-led vs product-led sales.',
        link: 'https://www.reforge.com/brief/growth-loops',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 16. Statistics & Probability
  {
    category: 'Statistics & Probability',
    items: [
      {
        title: 'Probability Distributions Explained by StatQuest',
        description: 'Clear, intuitive graphical introduction to normal, binomial, Poisson, uniform, and exponential probability density functions without mathematical overload.',
        link: 'https://www.youtube.com/watch?v=oI3hZASlnyM',
        type: 'video', status: 'published'
      },
      {
        title: 'Bayes Theorem: The Geometry of Changing Your Mind',
        description: 'Award-winning 3Blue1Brown video showing how prior probabilities, likelihood ratios, and evidence combine geometrically to yield posterior probabilities.',
        link: 'https://www.youtube.com/watch?v=HZGCoVF3YvM',
        type: 'video', status: 'published'
      },
      {
        title: 'Harvard Stat 110: Introduction to Probability Lectures',
        description: 'Prof. Joe Blitzstein famed Harvard course covering conditional probability, random variables, expectation, variance, conditioning, and Markov chains.',
        link: 'https://www.youtube.com/watch?v=KbB0FjPg0mw',
        type: 'video', status: 'published'
      },
      {
        title: 'Central Limit Theorem Visualized & Proven',
        description: 'Visual demonstration showing why sample means of any independent, identically distributed random variables converge toward a Gaussian normal distribution.',
        link: 'https://www.youtube.com/watch?v=zeJD6dqJ5lo',
        type: 'video', status: 'published'
      },
      {
        title: 'Hypothesis Testing, P-Values, and Significance Levels',
        description: 'Learn how to set up null and alternative hypotheses, calculate z-scores and t-statistics, choose alpha significance levels, and interpret confidence intervals.',
        link: 'https://www.youtube.com/watch?v=tTeMYuS87oU',
        type: 'video', status: 'published'
      },
      {
        title: 'Introduction to Probability (Harvard Blitzstein Open Book)',
        description: 'Free comprehensive textbook companion containing mathematical formulas, theorems, probability distribution tables, and worked challenge problems.',
        link: 'https://projects.iq.harvard.edu/stat110/home',
        type: 'document', status: 'published'
      },
      {
        title: 'Online Statistics Education: An Interactive Multimedia Course',
        description: 'Open-access statistics handbook detailing descriptive metrics, sampling distributions, bivariate correlation, linear regression, and chi-square tests.',
        link: 'https://onlinestatbook.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'Probability & Statistics Formula Summary Sheet',
        description: 'Essential quick sheet summarizing permutations, combinations, conditional probability, expectation properties, variance rules, and covariance formulas.',
        link: 'https://www.stat.cmu.edu/~cshalizi/36-220/lecture-notes/formula-sheet.pdf',
        type: 'document', status: 'published'
      },
      {
        title: 'Seeing Theory: A Visual Introduction to Probability',
        description: 'Brown University interactive web project using animations and simulations to convey basic probability, compound events, and statistical inference.',
        link: 'https://seeing-theory.brown.edu/',
        type: 'document', status: 'published'
      },
      {
        title: 'Markov Chains and Transition Matrices (Draft)',
        description: 'Student summary of state space definitions, transition probability matrices, stationary distributions, absorbing states, and ergodicity theorems.',
        link: 'https://en.wikipedia.org/wiki/Markov_chain',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 17. UI/UX Design & HCI
  {
    category: 'UI/UX Design & HCI',
    items: [
      {
        title: 'Figma UI Design Full Crash Course for Beginners',
        description: 'Learn UI design fundamentals in Figma: auto-layout, components, variants, design systems, responsive constraints, typography scales, and interactive prototyping.',
        link: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8',
        type: 'video', status: 'published'
      },
      {
        title: 'The Design of Everyday Things by Don Norman Review',
        description: 'Explore the fundamental concepts of human-centered design: affordances, signifiers, conceptual models, feedback loops, and preventing human error.',
        link: 'https://www.youtube.com/watch?v=nIqN-x93qL4',
        type: 'video', status: 'published'
      },
      {
        title: 'Typography & Visual Hierarchy in Modern Web Design',
        description: 'Master font pairing, proportional scale systems, line height, letter spacing, contrast ratios, and whitespace rules to direct user attention effectively.',
        link: 'https://www.youtube.com/watch?v=W76mY6h5d7k',
        type: 'video', status: 'published'
      },
      {
        title: 'User Research & Usability Testing Methods',
        description: 'Learn how to conduct user interviews, unmoderated usability tests, card sorting exercises, journey mapping, and synthesizing findings into actionable personas.',
        link: 'https://www.youtube.com/watch?v=xM_2p-4w1_U',
        type: 'video', status: 'published'
      },
      {
        title: 'Color Theory & Palette Selection for Digital Products',
        description: 'Learn the psychological impact of colors, the 60-30-10 rule, complementary and analogous palettes, accessibility contrast (APCA), and dark mode adjustments.',
        link: 'https://www.youtube.com/watch?v=AvgCkHrcj90',
        type: 'video', status: 'published'
      },
      {
        title: 'Nielsen Norman Group: 10 Usability Heuristics for UI Design',
        description: 'The golden standards of user interface design including visibility of system status, match between system and real world, error prevention, and recognition over recall.',
        link: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
        type: 'document', status: 'published'
      },
      {
        title: 'Google Material Design 3 Guidelines & Design System',
        description: 'Comprehensive design system documentation on dynamic color tokens, responsive layout grids, elevation surfaces, motion curves, and interaction states.',
        link: 'https://m3.material.io/',
        type: 'document', status: 'published'
      },
      {
        title: 'Apple Human Interface Guidelines (HIG)',
        description: 'Official design guidelines for iOS and macOS detailing typography, layout margins, system icons, haptics, navigation bars, and touch target sizes.',
        link: 'https://developer.apple.com/design/human-interface-guidelines/',
        type: 'document', status: 'published'
      },
      {
        title: 'Laws of UX: Psychological Principles in Interface Design',
        description: 'Collection of behavioral psychology laws affecting user interaction: Fitts Law, Hick Law, Jakob Law, Miller Law, and Zeigarnik effect.',
        link: 'https://lawsofux.com/',
        type: 'document', status: 'published'
      },
      {
        title: 'Design System Token Architecture & Spec (Draft)',
        description: 'Notes on naming design tokens, semantic vs global values, spacing scales, typography variables, and synchronizing design tokens between Figma and CSS.',
        link: 'https://m3.material.io/foundations/design-tokens/overview',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 18. Cloud Computing & Distributed Systems
  {
    category: 'Cloud Computing & Distributed Systems',
    items: [
      {
        title: 'AWS Certified Cloud Practitioner Full Course',
        description: 'Comprehensive overview of Amazon Web Services: EC2 virtual servers, S3 object storage, VPC networking, IAM role policies, RDS databases, and billing models.',
        link: 'https://www.youtube.com/watch?v=SOTamWNgDKc',
        type: 'video', status: 'published'
      },
      {
        title: 'System Design Interview: Design a URL Shortener or Twitter',
        description: 'Step-by-step system design framework: estimating scale, API design, database schemas, caching with Redis, load balancers, and partition key hashing.',
        link: 'https://www.youtube.com/watch?v=fMZMm_0ZhK4',
        type: 'video', status: 'published'
      },
      {
        title: 'CAP Theorem and Distributed Consensus (Raft Explained)',
        description: 'Understand Consistency, Availability, and Partition Tolerance, followed by a visual demonstration of the Raft leader election and log replication consensus algorithm.',
        link: 'https://www.youtube.com/watch?v=vYp4LYbnnW8',
        type: 'video', status: 'published'
      },
      {
        title: 'Microservices Architecture vs Monoliths: Trade-offs',
        description: 'Examine API gateways, service discovery, event-driven messaging with Kafka, distributed tracing, database-per-service patterns, and network overhead.',
        link: 'https://www.youtube.com/watch?v=CdBtQk85728',
        type: 'video', status: 'published'
      },
      {
        title: 'Serverless Architecture with AWS Lambda & Cloudflare Workers',
        description: 'Explore event-driven compute execution, cold starts, ephemeral execution limits, stateless design, edge computing latency, and cost efficiency.',
        link: 'https://www.youtube.com/watch?v=7uU_tKz6iWk',
        type: 'video', status: 'published'
      },
      {
        title: 'AWS Well-Architected Framework Whitepaper',
        description: 'Official cloud architecture blueprint covering the six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.',
        link: 'https://aws.amazon.com/architecture/well-architected/',
        type: 'document', status: 'published'
      },
      {
        title: 'The System Design Primer by Donne Martin (GitHub)',
        description: 'The most popular open study guide for system design interviews, covering load balancing, CDN caching, database sharding, asynchronous queues, and microservices.',
        link: 'https://github.com/donnemartin/system-design-primer',
        type: 'document', status: 'published'
      },
      {
        title: 'Google Cloud Architecture Center Guides',
        description: 'Enterprise architecture diagrams, reference patterns for multi-region failover, disaster recovery, zero-trust network access, and data pipelines.',
        link: 'https://cloud.google.com/architecture',
        type: 'document', status: 'published'
      },
      {
        title: 'Raft Consensus Algorithm Paper & Illustrated Notes',
        description: 'Study notes on Ongaro & Ousterhout paper "In Search of an Understandable Consensus Algorithm", detailing randomized timers, term numbers, and commit indices.',
        link: 'https://raft.github.io/',
        type: 'document', status: 'published'
      },
      {
        title: 'Distributed Tracing & OpenTelemetry Standards (Draft)',
        description: 'Technical notes on spans, context propagation headers (W3C TraceContext), collectors, and telemetry exporters for debugging microservice latency.',
        link: 'https://opentelemetry.io/docs/concepts/what-is-opentelemetry/',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 19. Operating Systems & Linux Kernel
  {
    category: 'Operating Systems & Linux Kernel',
    items: [
      {
        title: 'Operating Systems Course: Processes, Threads and IPC',
        description: 'Comprehensive university lectures covering fork() system calls, process control blocks (PCB), thread synchronization, race conditions, mutexes, and semaphores.',
        link: 'https://www.youtube.com/watch?v=26QPDBe-NB8',
        type: 'video', status: 'published'
      },
      {
        title: 'Linux Command Line Full Course for Beginners',
        description: 'Master bash navigation, file permissions (chmod, chown), pipeline operators (|), text processing with grep, awk, sed, process management (ps, kill), and systemd.',
        link: 'https://www.youtube.com/watch?v=ZtqBQ68cfJc',
        type: 'video', status: 'published'
      },
      {
        title: 'How Operating Systems Manage Memory: Virtual Memory & MMU',
        description: 'Visual tracking of how virtual memory addresses are translated by the Memory Management Unit into physical RAM pages via page tables and TLBs.',
        link: 'https://www.youtube.com/watch?v=p3q5BIWrMWk',
        type: 'video', status: 'published'
      },
      {
        title: 'Deadlocks in Operating Systems: Coffman Conditions',
        description: 'Analyze mutual exclusion, hold and wait, no preemption, and circular wait conditions, along with the Banker Algorithm for deadlock avoidance.',
        link: 'https://www.youtube.com/watch?v=rWFH6qoTptI',
        type: 'video', status: 'published'
      },
      {
        title: 'File Systems Internals: Inodes, Ext4, and Directory Trees',
        description: 'Understand how files are indexed on storage drives: inode structures, superblock metadata, hard links vs symbolic links, and journaling against corruption.',
        link: 'https://www.youtube.com/watch?v=t7Trp_Q0y6E',
        type: 'video', status: 'published'
      },
      {
        title: 'Operating Systems: Three Easy Pieces (OSTEP Free Book)',
        description: 'Renowned university textbook by Remzi & Andrea Arpaci-Dusseau covering Virtualization (CPU & memory), Concurrency (locks & condition variables), and Persistence (disks & RAIDs).',
        link: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'document', status: 'published'
      },
      {
        title: 'The Linux Documentation Project (TLDP): Kernel & System Admin',
        description: 'Classic collection of guides and HOWTO documents explaining kernel compilation, bootloader stages (GRUB), init processes, and hardware device drivers.',
        link: 'https://tldp.org/guides.html',
        type: 'document', status: 'published'
      },
      {
        title: 'Linux Man-Pages Online: System Calls & C Library (POSIX)',
        description: 'The definitive manual for Linux system calls (open, read, write, mmap, socket, epoll) and standard C library function specifications.',
        link: 'https://man7.org/linux/man-pages/',
        type: 'document', status: 'published'
      },
      {
        title: 'Bash Scripting Cheatsheet & Parameter Expansion Guide',
        description: 'Quick-reference guide to bash syntax: variables, positional arguments, string substitutions, test conditionals ([[]]), exit codes, and trap signals.',
        link: 'https://devhints.io/bash',
        type: 'document', status: 'published'
      },
      {
        title: 'Linux cgroups and Namespaces Container Isolation (Draft)',
        description: 'Student notes explaining control groups (cgroups v2) for CPU/memory limits, mount/network namespaces, and pivot_root for container sandboxing.',
        link: 'https://man7.org/linux/man-pages/man7/namespaces.7.html',
        type: 'document', status: 'draft'
      }
    ]
  },

  // 20. Computer Networking & Protocols
  {
    category: 'Computer Networking & Protocols',
    items: [
      {
        title: 'Computer Networking Complete Course: OSI & TCP/IP Models',
        description: 'Explore the 7 layers of the OSI model: Physical cabling, Data Link Ethernet framing, Network IP routing, Transport TCP/UDP, and Application layer HTTP/DNS.',
        link: 'https://www.youtube.com/watch?v=IPvYjXCsTg8',
        type: 'video', status: 'published'
      },
      {
        title: 'How the Internet Works: Packets, Routers, and DNS',
        description: 'Visual journey following an HTTP request across undersea fiber optic cables, BGP routing decisions, domain name resolution, and CDN edge caches.',
        link: 'https://www.youtube.com/watch?v=7_LPdttKXPc',
        type: 'video', status: 'published'
      },
      {
        title: 'TCP 3-Way Handshake & Flow Control Explained',
        description: 'Detailed analysis of SYN, SYN-ACK, ACK packet exchange, sequence numbers, sliding window buffers, cumulative acknowledgments, and congestion control algorithms.',
        link: 'https://www.youtube.com/watch?v=bW_WLeGmswQ',
        type: 'video', status: 'published'
      },
      {
        title: 'Subnetting and IPv4/IPv6 Addressing Made Easy',
        description: 'Learn binary subnet masks, CIDR notation (/24, /28), network IDs, broadcast addresses, and calculating available host ranges for network certifications.',
        link: 'https://www.youtube.com/watch?v=s_Ntt6eTn94',
        type: 'video', status: 'published'
      },
      {
        title: 'TLS/HTTPS Handshake: Certificate Authorities and Key Exchange',
        description: 'Understand how SSL/TLS 1.3 establishes encrypted sessions: certificate chains, elliptic-curve Diffie-Hellman key exchange, and symmetric session keys.',
        link: 'https://www.youtube.com/watch?v=86cQJUPu4AU',
        type: 'video', status: 'published'
      },
      {
        title: 'Computer Networking: A Top-Down Approach (Kurose & Ross)',
        description: 'Study resource for the leading university networking textbook, featuring Wireshark lab assignments, protocol state machines, and RFC references.',
        link: 'http://gaia.cs.umass.edu/kurose_ross/index.php',
        type: 'document', status: 'published'
      },
      {
        title: 'IETF RFC 9110: HTTP Semantics & Standard Specification',
        description: 'The definitive standard RFC document specifying HTTP methods (GET, POST, PUT, DELETE), status codes (200, 301, 404, 500), headers, and caching directives.',
        link: 'https://datatracker.ietf.org/doc/html/rfc9110',
        type: 'document', status: 'published'
      },
      {
        title: 'Wireshark Network Packet Analysis User Guide',
        description: 'Comprehensive guide to capturing live network traffic, applying display filters (tcp.port == 80), analyzing TCP retransmissions, and inspecting frame payloads.',
        link: 'https://www.wireshark.org/docs/wsug_html_chunked/',
        type: 'document', status: 'published'
      },
      {
        title: 'Subnetting & CIDR Calculation Reference Cheat Sheet',
        description: 'Practical reference table matching CIDR prefix lengths (/8 through /30) to decimal subnet masks, total address counts, and usable host counts.',
        link: 'https://www.calculator.net/ip-subnet-calculator.html',
        type: 'document', status: 'published'
      },
      {
        title: 'BGP Routing and Autonomous Systems (Draft)',
        description: 'Technical notes on Border Gateway Protocol, interior vs exterior BGP, path vector routing, autonomous system numbers (ASNs), and route hijacking prevention.',
        link: 'https://en.wikipedia.org/wiki/Border_Gateway_Protocol',
        type: 'document', status: 'draft'
      }
    ]
  }
];

async function seedDatabase() {
  console.log('Connecting to database to seed 20 categories and 200 resources...');

  // 1. Ensure demo user exists
  const [userRows] = await pool.query("SELECT id FROM users WHERE username = 'demo'");
  let userId;
  if (userRows.length > 0) {
    userId = userRows[0].id;
  } else {
    const bcrypt = require('bcryptjs');
    const hash = await bcrypt.hash('Demo1234', 10);
    const [res] = await pool.query(
      "INSERT INTO users (username, email, password_hash) VALUES ('demo', 'demo@example.com', ?)",
      [hash]
    );
    userId = res.insertId;
  }

  // 2. Clean up existing resources and categories
  await pool.query('DELETE FROM resources');
  await pool.query('DELETE FROM categories');
  await pool.query('ALTER TABLE categories AUTO_INCREMENT = 1');
  await pool.query('ALTER TABLE resources AUTO_INCREMENT = 1');

  // 3. Insert all 20 categories
  const categoryIdMap = {};
  for (let i = 0; i < CATEGORIES_DATA.length; i++) {
    const cat = CATEGORIES_DATA[i];
    const [res] = await pool.query('INSERT INTO categories (name) VALUES (?)', [cat.name]);
    categoryIdMap[cat.name] = res.insertId;
  }
  console.log(`Inserted ${CATEGORIES_DATA.length} categories.`);

  // 4. Generate 200 unique PNG images and insert 200 resources
  let totalResources = 0;
  for (let catIndex = 0; catIndex < ALL_RESOURCES.length; catIndex++) {
    const catBlock = ALL_RESOURCES[catIndex];
    const categoryId = categoryIdMap[catBlock.category];
    const catConfig = CATEGORIES_DATA[catIndex];
    const [r1, g1, b1, r2, g2, b2] = catConfig.colors;

    for (let itemIndex = 0; itemIndex < catBlock.items.length; itemIndex++) {
      const item = catBlock.items[itemIndex];
      const imageFilename = `res_img_cat${String(catIndex + 1).padStart(2, '0')}_${String(itemIndex + 1).padStart(2, '0')}.png`;
      const imagePath = path.join(UPLOADS_DIR, imageFilename);

      // Generate the physical PNG image file in uploads
      generateShowcasePng(imagePath, item.title, catBlock.category, r1, g1, b1, r2, g2, b2);

      // Insert into MySQL resources table
      await pool.query(
        `INSERT INTO resources (user_id, category_id, title, description, link, status, image_filename)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, categoryId, item.title, item.description, item.link, item.status, imageFilename]
      );
      totalResources++;
    }
  }

  console.log(`Successfully generated 200 showcase PNG images and inserted ${totalResources} resources!`);

  // 5. Update database/seed.sql file
  generateSeedSqlFile();
}

function escapeSql(str) {
  if (!str) return 'NULL';
  return "'" + str.replace(/'/g, "''") + "'";
}

function generateSeedSqlFile() {
  const seedSqlPath = path.join(__dirname, '..', '..', 'database', 'seed.sql');
  let sql = `-- Study Resource Board: 20 Categories & 200 Curated Resources
-- Run: mysql -u root -p < database/schema.sql
--      mysql -u root -p < database/seed.sql
USE study_board;

-- 20 Subject Categories
INSERT INTO categories (id, name) VALUES
`;
  const catLines = CATEGORIES_DATA.map((c, i) => `  (${i + 1}, ${escapeSql(c.name)})`).join(',\n');
  sql += catLines + ';\n\n';

  sql += `-- Demo User (run 'npm run demo-user' to set active bcrypt password)
INSERT INTO users (id, username, email, password_hash) VALUES
  (1, 'demo', 'demo@example.com', '$2a$10$eE0Ua9r9aYV6Pz0Q8pQe0e4V1NfP1v4UeP8P8P8P8P8P8P8P8P8P8')
ON DUPLICATE KEY UPDATE username='demo';

SET @u = (SELECT id FROM users WHERE username = 'demo');

-- 200 Resources (10 per category with Video/Document links and image filenames)
INSERT INTO resources (user_id, category_id, title, description, link, status, image_filename) VALUES
`;

  const resourceLines = [];
  for (let catIndex = 0; catIndex < ALL_RESOURCES.length; catIndex++) {
    const catBlock = ALL_RESOURCES[catIndex];
    const categoryId = catIndex + 1;
    for (let itemIndex = 0; itemIndex < catBlock.items.length; itemIndex++) {
      const item = catBlock.items[itemIndex];
      const imageFilename = `res_img_cat${String(catIndex + 1).padStart(2, '0')}_${String(itemIndex + 1).padStart(2, '0')}.png`;
      resourceLines.push(
        `  (@u, ${categoryId}, ${escapeSql(item.title)}, ${escapeSql(item.description)}, ${escapeSql(item.link)}, ${escapeSql(item.status)}, ${escapeSql(imageFilename)})`
      );
    }
  }

  sql += resourceLines.join(',\n') + ';\n';
  fs.writeFileSync(seedSqlPath, sql, 'utf8');
  console.log(`Updated ${seedSqlPath} with all 20 categories and 200 resources.`);
}

seedDatabase()
  .then(() => pool.end())
  .catch((err) => {
    console.error('Seeding error:', err);
    process.exit(1);
  });

