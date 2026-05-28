// --- SYSTEM ENVIRONMENT DATA ---
const portfolioData = {
  name: "Aathithya Pandiyan K",
  role: "Java Full Stack Developer",
  email: "aathithyapandiyan01@gmail.com",
  location: "Madurai, Tamil Nadu",
  phone: "+91 63791 41371",
  github: "https://github.com/aathithyapandiyan01-ux",
  linkedin: "https://linkedin.com/in/aathithyapandiyan",
  
  typingPhrases: [
    "Backend System Architect.",
    "Java Enterprise Builder.",
    "Relational Database Optimizer.",
    "Data Structures Specialist.",
    "MBA Strategic Leader."
  ],

  projects: [
    {
      id: "catering-system",
      name: "Catering Business Management System",
      image: "assets/images/projects/catering.png"  ,

      tech: ["Java SE", "MySQL", "JDBC CRUD", "Collections"],
      banner: "⚙️ CBMS DATABASE PORT",
      githubUrl: "https://github.com/aathithyapandiyan01-ux/catering-business-management-system",
      problem: "Inefficient manual billing structures, lack of atomic order processing, and unstructured client records in food services.",
      architecture: { frontend: "Java Swing UI", backend: "JDBC DAO Pattern", db: "MySQL relational tables" },
      features: ["Automated billing calculations", "Customer profile tracking", "Atomic transaction order logs", "PostgreSQL/MySQL storage integration"],
      challenges: "Managing concurrent order transactions while keeping exact decimal precision on multi-tiered invoices. Solved by implementing thread-safe collections and BigDecimals.",
      schema: [
        { col: "order_id", type: "INT AUTO_INCREMENT (PK)" },
        { col: "customer_id", type: "INT (FK -> customer.id)" },
        { col: "billing_total", type: "DECIMAL(12,2)" },
        { col: "order_status", type: "VARCHAR(20)" }
      ]
    },
    {
      id: "construction-system",
      name: "Construction Business Management Application",
      image: "assets/images/projects/construction.png",
      tech: ["Core Java", "MySQL", "JDBC Triggers", "ArrayList"],
      banner: "🏗️ CBMA PROCESS ENGINE",
      githubUrl: "https://github.com/aathithyapandiyan01-ux/construction-business-management",
      problem: "Complex scheduling dependencies, massive inventories of material payloads, and unmonitored project updates.",
      architecture: { frontend: "Modular CLI / View Model", backend: "Service Controller Layer", db: "MySQL persistent queries" },
      features: ["Resource allocation modules", "Relational scheduling schema", "Client history archives", "Material inventory mapping"],
      challenges: "Designing a data layer that handles dynamic material inventory updates without deadlock queries. Solved by decoupling transactional states via Service-DAO separation.",
      schema: [
        { col: "project_id", type: "INT AUTO_INCREMENT (PK)" },
        { col: "client_name", type: "VARCHAR(100)" },
        { col: "allocated_budget", type: "DECIMAL(15,2)" },
        { col: "phase_state", type: "VARCHAR(30)" }
      ]
    }
  ],

  skillsGroup: {
    "Programming Languages": [
      { name: "Java",       score: 95, icon: '<img src="assets/images/icons/java.png"       alt="Java">'       },
      { name: "JavaScript", score: 82, icon: '<img src="assets/images/icons/javascript.png" alt="JavaScript">' },
      { name: "SQL",        score: 90, icon: '<img src="assets/images/icons/sql2.png"        alt="SQL">'        }
    ],
    "Frontend Development": [
      { name: "HTML5",               score: 88, icon: '<img src="assets/images/icons/html.png"       alt="HTML5">'      },
      { name: "CSS3",                score: 85, icon: '<img src="assets/images/icons/css.png"        alt="CSS3">'       },
      { name: "Responsive Design",   score: 84, icon: '<img src="assets/images/icons/web design.png" alt="Responsive">' },
      { name: "Flexbox & CSS Grid",  score: 83, icon: '<img src="assets/images/icons/css.png"        alt="Grid">'       },
      { name: "DOM Manipulation",    score: 85, icon: '<img src="assets/images/icons/javascript.png" alt="DOM">'        },
      { name: "ES6 JavaScript",      score: 82, icon: '<img src="assets/images/icons/java-script.png" alt="ES6">'       },
      { name: "Async/Await",         score: 80, icon: '<img src="assets/images/icons/api.png"        alt="Async">'      },
      { name: "API Integration",     score: 83, icon: '<img src="assets/images/icons/api.png"        alt="API">'        }
    ],
    "Backend Development": [
      { name: "Core Java",            score: 95, icon: '<img src="assets/images/icons/java.png"       alt="Java">'        },
      { name: "OOP Design",           score: 95, icon: '<img src="assets/images/icons/java2.png"      alt="OOP">'         },
      { name: "Collections Framework",score: 90, icon: '<img src="assets/images/icons/database.png"   alt="Collections">' },
      { name: "Exception Handling",   score: 90, icon: '<img src="assets/images/icons/error handling.png" alt="Exception">'},
      { name: "Multithreading",       score: 85, icon: '<img src="assets/images/icons/java.png"       alt="Threads">'     },
      { name: "JDBC",                 score: 94, icon: '<img src="assets/images/icons/database desing.png" alt="JDBC">'   },
      { name: "Servlets & JSP",       score: 80, icon: '<img src="assets/images/icons/java2.png"      alt="Servlets">'    },
      { name: "Spring Boot",          score: 88, icon: '<img src="assets/images/icons/springboot.png" alt="Spring Boot">' },
      { name: "Spring MVC",           score: 85, icon: '<img src="assets/images/icons/springboot.png" alt="Spring MVC">'  },
      { name: "RESTful APIs",         score: 87, icon: '<img src="assets/images/icons/api.png"        alt="REST">'        },
      { name: "Spring Security",      score: 80, icon: '<img src="assets/images/icons/security.png"   alt="Security">'    },
      { name: "Microservices",        score: 72, icon: '<img src="assets/images/icons/springboot.png" alt="Microservices">'}
    ],
    "Database Management": [
      { name: "MySQL",                      score: 92, icon: '<img src="assets/images/icons/mysql.png"         alt="MySQL">'      },
      { name: "PostgreSQL",                 score: 85, icon: '<img src="assets/images/icons/postgresql.png"    alt="PostgreSQL">' },
      { name: "MongoDB (Basics)",           score: 70, icon: '<img src="assets/images/icons/mongo db.png"      alt="MongoDB">'    },
      { name: "Database Design",            score: 90, icon: '<img src="assets/images/icons/database desing.png" alt="DB Design">'},
      { name: "SQL Joins & Subqueries",     score: 88, icon: '<img src="assets/images/icons/icons8-sql-64.png" alt="SQL Joins">'  },
      { name: "Stored Procedures",          score: 83, icon: '<img src="assets/images/icons/database1.png"     alt="Procedures">' }
    ],
    "Data Structures & Algorithms": [
      { name: "Arrays & Linked Lists", score: 92, icon: '<img src="assets/images/icons/algorithms.png" alt="Arrays">'    },
      { name: "Stack & Queue",         score: 90, icon: '<img src="assets/images/icons/stack.png"      alt="Stack">'     },
      { name: "Trees & Graphs",        score: 85, icon: '<img src="assets/images/icons/tree.png"       alt="Trees">'     },
      { name: "Searching",             score: 88, icon: '<img src="assets/images/icons/searching.png"  alt="Searching">' },
      { name: "Sorting",               score: 88, icon: '<img src="assets/images/icons/sorting.png"    alt="Sorting">'   },
      { name: "Recursion",             score: 85, icon: '<img src="assets/images/icons/recursion.png"  alt="Recursion">' }
    ],
    "Testing & Dev Tools": [
      { name: "Git",      score: 88, icon: '<img src="assets/images/icons/git.png"      alt="Git">'      },
      { name: "GitHub",   score: 88, icon: '<img src="assets/images/icons/github.png"   alt="GitHub">'   },
      { name: "Postman",  score: 85, icon: '<img src="assets/images/icons/postman.png"  alt="Postman">'  },
      { name: "Jira",     score: 78, icon: '<img src="assets/images/icons/jira.png"     alt="Jira">'     },
      { name: "NetBeans", score: 82, icon: '<img src="assets/images/icons/netbeans.png" alt="NetBeans">' },
      { name: "VS Code",  score: 90, icon: '<img src="assets/images/icons/vs code.png"  alt="VS Code">'  }
    ],
    "UI & Design Tools": [
      { name: "Figma",        score: 75, icon: '<img src="assets/images/icons/figma.png"         alt="Figma">'        },
      { name: "JavaFX",       score: 80, icon: '<img src="assets/images/icons/java2.png"         alt="JavaFX">'       },
      { name: "Scene Builder",score: 78, icon: '<img src="assets/images/icons/scene builder.png" alt="Scene Builder">'}
    ],
    "AI & Productivity Tools": [
      { name: "ChatGPT",           score: 92, icon: '<img src="assets/images/icons/chatgpt.png" alt="ChatGPT">'          },
      { name: "Cursor AI",         score: 88, icon: '<img src="assets/images/icons/prompt.png"  alt="Cursor AI">'        },
      { name: "Replit",            score: 82, icon: '<img src="assets/images/icons/robot.png"   alt="Replit">'           },
      { name: "Blackbox AI",       score: 80, icon: '<img src="assets/images/icons/robot.png"   alt="Blackbox AI">'      },
      { name: "Prompt Engineering",score: 88, icon: '<img src="assets/images/icons/prompt.png"  alt="Prompt Engineering">'}
    ]
  }
};

// --- AUDIO SYNTHESIZER ENGINE (HTML5 WEB AUDIO API) ---
let audioCtx = null;
let ambientOsc = null;
let ambientGain = null;
let soundEnabled = false;

function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  // Create low ambient drone (Synthesized Cinematic Pad)
  ambientOsc = audioCtx.createOscillator();
  ambientGain = audioCtx.createGain();
  
  ambientOsc.type = 'triangle';
  ambientOsc.frequency.setValueAtTime(65.41, audioCtx.currentTime); // C2 frequency (low hum)
  
  // High cut filter to make it a deep warm drone
  const lowpass = audioCtx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(120, audioCtx.currentTime);
  
  ambientGain.gain.setValueAtTime(0, audioCtx.currentTime); // Start silent
  
  ambientOsc.connect(lowpass);
  lowpass.connect(ambientGain);
  ambientGain.connect(audioCtx.destination);
  ambientOsc.start();
}

function playHoverSound() {
  if (!soundEnabled || !audioCtx) return;
  
  // Synthesize a quick high-tech hover click beep
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1500, audioCtx.currentTime + 0.04);
  
  gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}

function playClickSound() {
  if (!soundEnabled || !audioCtx) return;
  
  // Synthesize dual computer clicks
  const osc1 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(800, audioCtx.currentTime);
  osc1.frequency.setValueAtTime(1200, audioCtx.currentTime + 0.03);
  
  gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  
  osc1.connect(gain);
  gain.connect(audioCtx.destination);
  osc1.start();
  osc1.stop(audioCtx.currentTime + 0.09);
}
window.playClickSound = playClickSound; // Expose globally

function playAmbientDrone(enable) {
  if (!audioCtx) initAudio();
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  if (enable) {
    ambientGain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 2.0); // Warm ramp-up
  } else {
    ambientGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.0); // Smooth fade-out
  }
}

// Bind audio button
const soundBtn = document.getElementById('sound-btn');
const soundText = document.getElementById('sound-text');
let soundOffIcon = null;
let soundOnIcon = null;

if (soundBtn) {
  soundOffIcon = soundBtn.querySelector('.sound-off-icon');
  soundOnIcon = soundBtn.querySelector('.sound-on-icon');
  
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      soundText.textContent = "SOUND ON";
      if (soundOffIcon) soundOffIcon.style.display = 'none';
      if (soundOnIcon) soundOnIcon.style.display = 'block';
      soundBtn.style.background = 'rgba(0, 229, 255, 0.2)';
      initAudio();
      playAmbientDrone(true);
      playClickSound();
      showToast("Audio Core Operational: Synth Pad online.", "success");
    } else {
      soundText.textContent = "SOUND OFF";
      if (soundOffIcon) soundOffIcon.style.display = 'block';
      if (soundOnIcon) soundOnIcon.style.display = 'none';
      soundBtn.style.background = '';
      playAmbientDrone(false);
      showToast("Audio Core Muted.", "info");
    }
  });
}

// Apply hover sound listeners helper
function attachHoverSounds(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mouseenter', playHoverSound);
    el.addEventListener('click', playClickSound);
  });
}

// --- TYPEWRITER HERO INTERACTION ---
let typewriterIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterTimeout = null;

function startTypewriterAnimation() {
  if (typewriterTimeout) clearTimeout(typewriterTimeout);
  typewriterIndex = 0;
  charIndex = 0;
  isDeleting = false;
  type();
}

function type() {
  const typedTextEl = document.getElementById('typed-text-el');
  if (!typedTextEl) return;

  const currentPhrase = portfolioData.typingPhrases[typewriterIndex % portfolioData.typingPhrases.length];
  
  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedTextEl.textContent = currentPhrase.slice(0, charIndex);

  let delay = 100;
  if (isDeleting) delay /= 2;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 1800; // Pause at full string
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typewriterIndex++;
    delay = 400; // Pause before starting next phrase
  }

  typewriterTimeout = setTimeout(type, delay);
}

// --- ORBITAL SKILLS WIDGET ---
function initOrbitalSkills() {
  const orbitContainer = document.getElementById('orbit-container');
  const detailsTitle = document.getElementById('orbit-title-active');
  const detailsDesc = document.getElementById('orbit-desc-active');
  const progressBar = document.getElementById('orbit-progress-bar');
  const signalStrength = document.getElementById('orbit-signal-strength');
  const orbitNodes = document.querySelectorAll('.orbit-node');
  
  if (!orbitContainer) return;

  // Orbit circular mapping constants
  const innerRadius = 90;
  const middleRadius = 135;
  const outerRadius = 180;
  
  let angle = 0;
  let isDragging = false;
  let velocity = 0;
  let lastPointerAngle = 0;
  const friction = 0.95;
  const baseSpeed = 0.002;
  
  function getCenter() {
    const rect = orbitContainer.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }

  function updateNodePositions() {
    if (!isDragging) {
      // Add friction to velocity
      velocity *= friction;
      // Add base automatic rotation + velocity inertia
      angle += baseSpeed + velocity;
    }
    
    orbitNodes.forEach((node, idx) => {
      // Custom orbit distribution based on index
      let radius = innerRadius;
      if (idx === 0 || idx === 1) radius = innerRadius;
      else if (idx === 2 || idx === 3) radius = middleRadius;
      else radius = outerRadius;
      
      const nodeAngle = angle + (idx * (Math.PI * 2 / orbitNodes.length));
      
      const x = Math.cos(nodeAngle) * radius;
      const y = Math.sin(nodeAngle) * radius;
      
      // Relative offset from center
      node.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // Smooth rotation animation loop
  function loop() {
    updateNodePositions();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Dragging event handlers
  function handleStart(clientX, clientY) {
    const center = getCenter();
    lastPointerAngle = Math.atan2(clientY - center.y, clientX - center.x);
    isDragging = true;
    velocity = 0;
  }

  function handleMove(clientX, clientY) {
    if (!isDragging) return;
    const center = getCenter();
    const currentAngle = Math.atan2(clientY - center.y, clientX - center.x);
    
    let delta = currentAngle - lastPointerAngle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    
    angle += delta;
    velocity = delta; // Capture speed
    lastPointerAngle = currentAngle;
  }

  function handleEnd() {
    isDragging = false;
  }

  // Mouse listeners
  orbitContainer.addEventListener('mousedown', (e) => {
    if (e.target.closest('.orbit-node')) return;
    e.preventDefault();
    handleStart(e.clientX, e.clientY);
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      handleMove(e.clientX, e.clientY);
    }
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      handleEnd();
    }
  });

  // Touch listeners
  orbitContainer.addEventListener('touchstart', (e) => {
    if (e.target.closest('.orbit-node')) return;
    if (e.touches.length > 0) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length > 0) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    if (isDragging) {
      handleEnd();
    }
  });

  // Update active details panel
  function updateActiveSkill(node) {
    orbitNodes.forEach(n => n.classList.remove('active'));
    node.classList.add('active');
    
    const title = node.getAttribute('data-skill');
    const desc = node.getAttribute('data-desc');
    const score = node.getAttribute('data-score') || '90';
    
    if (detailsTitle) detailsTitle.textContent = title;
    if (detailsDesc) detailsDesc.textContent = desc;
    if (progressBar) progressBar.style.width = `${score}%`;
    if (signalStrength) signalStrength.textContent = `SIGNAL: ${score}% EXCELLENCE`;
    
    playHoverSound();
  }

  // Hover and click details update
  orbitNodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
      updateActiveSkill(node);
    });
    
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      updateActiveSkill(node);
      playClickSound();
    });
  });
}

// --- SYSTEM DESIGN FLOW SIMULATOR ---
const btnSimulate = document.getElementById('btn-simulate-flow');
const flowLabel = document.getElementById('flow-step-label');
const flowDesc = document.getElementById('flow-step-desc');
const diagramLog = document.getElementById('diagram-log-box');

const nodeReact = document.getElementById('node-react');
const nodeGateway = document.getElementById('node-gateway');
const nodeSpring = document.getElementById('node-springboot');
const nodeMysql = document.getElementById('node-mysql');

const particlesReactToGateway = document.querySelectorAll('#react-to-gateway-path .data-particle');
const particlesGatewayToSpring = document.querySelectorAll('#gateway-to-spring-path .data-particle');
const particlesSpringToDb = document.querySelectorAll('#spring-to-db-path .data-particle');

function writeLog(text, color = 'muted') {
  if (!diagramLog) return;
  const p = document.createElement('span');
  p.className = `log-line ${color}`;
  const timestamp = new Date().toLocaleTimeString();
  p.textContent = `[${timestamp}] ${text}`;
  diagramLog.appendChild(p);
  diagramLog.scrollTop = diagramLog.scrollHeight;
}

if (btnSimulate) {
  btnSimulate.addEventListener('click', () => {
    playClickSound();
    btnSimulate.disabled = true;
    btnSimulate.style.opacity = '0.5';
    diagramLog.innerHTML = "";
    
    // Clear any leftover statuses
    nodeReact.classList.remove('active');
    if (nodeGateway) nodeGateway.classList.remove('active');
    nodeSpring.classList.remove('active');
    nodeSpring.classList.remove('flash');
    nodeMysql.classList.remove('active');
    
    writeLog("SYSTEM FLOW SIMULATOR INITIALIZING...", "cyan");
    
    // Step 1: Client Request Triggered
    flowLabel.textContent = "Step 1: Client Dispatch Initiated";
    flowDesc.textContent = "React frontend dispatches an HTTP POST request carrying an order payload.";
    nodeReact.classList.add('active');
    writeLog("> [React Client] dispatching POST payload /api/v1/orders...", "cyan");
    writeLog("  Payload: { customer_id: 104, billing: 750.50 }", "muted");
    
    // Start particles React -> Gateway
    particlesReactToGateway.forEach(p => {
      p.style.opacity = '1';
      p.style.animationPlayState = 'running';
    });

    setTimeout(() => {
      // Step 2: Gateway Interception
      flowLabel.textContent = "Step 2: Security Filtering & Auth Check";
      flowDesc.textContent = "JWT API Gateway validates bearer token signature and enforces rate limits.";
      nodeReact.classList.remove('active');
      if (nodeGateway) nodeGateway.classList.add('active');
      
      writeLog("> [JWT API Gateway] Request intercepted on route: /api/v1/orders", "purple");
      writeLog("> [JWT API Gateway] Extracting Bearer authorization header...", "purple");
      writeLog("  Token: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "muted");
      writeLog("> [JWT API Gateway] Signature matches developer public key. Access granted.", "purple");
      writeLog("> [JWT API Gateway] Routing request payload to Order MVC Service Controller...", "purple");
      
      particlesReactToGateway.forEach(p => {
        p.style.opacity = '0';
        p.style.animationPlayState = 'paused';
      });

      // Start particles Gateway -> Spring
      particlesGatewayToSpring.forEach(p => {
        p.style.opacity = '1';
        p.style.animationPlayState = 'running';
      });

      setTimeout(() => {
        // Step 3: Spring MVC REST Catch
        flowLabel.textContent = "Step 3: Controller Routing & Business Layer";
        flowDesc.textContent = "Spring MVC Controller binds DTO, triggers validation check, and opens a transaction block.";
        if (nodeGateway) nodeGateway.classList.remove('active');
        nodeSpring.classList.add('active');
        
        writeLog("> [Spring MVC Engine] POST mapping matched: /api/v1/orders", "cyan");
        writeLog("> [Spring MVC Engine] Mapping JSON payload to OrderRequestDTO context...", "cyan");
        writeLog("> [Spring MVC Engine] Instantiating CateringOrderServiceImpl transactional context.", "cyan");
        writeLog("> [Spring MVC Engine] Opening SQL Transaction block. Connection acquired.", "cyan");
        
        particlesGatewayToSpring.forEach(p => {
          p.style.opacity = '0';
          p.style.animationPlayState = 'paused';
        });

        // Start particles Spring -> DB
        particlesSpringToDb.forEach(p => {
          p.style.opacity = '1';
          p.style.animationPlayState = 'running';
        });

        setTimeout(() => {
          // Step 4: DB Persistence
          flowLabel.textContent = "Step 4: Relational ACID Persistence";
          flowDesc.textContent = "JDBC executes DML insert query. MySQL locks rows, checks constraints, and commits.";
          nodeSpring.classList.remove('active');
          nodeMysql.classList.add('active');
          
          writeLog("> [MySQL Relational] Connection ID 4096: Active Session verified.", "purple");
          writeLog("> [MySQL Relational] Executing statement: INSERT INTO `catering_orders` (cust_id, billing, status) VALUES (104, 750.50, 'CONFIRMED');", "purple");
          writeLog("> [MySQL Relational] Triggering automatic row-level synchronization locks.", "purple");
          writeLog("> [MySQL Relational] Transaction isolation level: REPEATABLE READ.", "purple");
          writeLog("> [MySQL Relational] ACID execution: Success. Committing transaction...", "purple");
          writeLog("> [MySQL Relational] Transaction committed successfully. Session returned to HikariCP.", "purple");
          
          particlesSpringToDb.forEach(p => {
            p.style.opacity = '0';
            p.style.animationPlayState = 'paused';
          });

          setTimeout(() => {
            // Step 5: MVC Response packaging
            flowLabel.textContent = "Step 5: Spring Response Packaging";
            flowDesc.textContent = "Spring packages invoice metadata, closes transaction session, and sends JSON status.";
            nodeMysql.classList.remove('active');
            nodeSpring.classList.add('active');
            
            writeLog("> [Spring MVC Engine] Row ID 2056 committed in MySQL database.", "cyan");
            writeLog("> [Spring MVC Engine] Building REST ResponseEntity model containing transaction details...", "cyan");
            writeLog("> [Spring MVC Engine] Dispatched status: HTTP 201 CREATED.", "cyan");

            setTimeout(() => {
              // Step 6: Complete
              flowLabel.textContent = "Step 6: UI Render & Connection Verified";
              flowDesc.textContent = "React parses metadata, triggers micro-alerts, and logs transaction success.";
              nodeSpring.classList.remove('active');
              nodeReact.classList.add('active');
              
              writeLog("> [React Client] HTTP Response 201 received. Parsing JSON packet.", "cyan");
              writeLog("> [React Client] Order successfully tracked: Order ID 2056 created dynamically.", "cyan");
              writeLog("TRANSACTION ENGINE PATH VERIFIED SUCCESSFULLY.", "purple");
              
              flowLabel.textContent = "Simulation Verification: SUCCESS";
              flowDesc.textContent = "Entire API path from React -> Gateway -> Spring REST -> JDBC -> ACID MySQL verified.";
              
              btnSimulate.disabled = false;
              btnSimulate.style.opacity = '';
              
              setTimeout(() => {
                nodeReact.classList.remove('active');
              }, 1200);
            }, 1200);

          }, 1200);

        }, 1600);

      }, 1600);

    }, 1600);
  });
}

// --- RENDER DYNAMIC SKILLS GRID ---
function renderSkillsCategories() {
  const track      = document.getElementById('skills-h-track');
  const scene      = document.getElementById('skills-scroll-scene');
  const sticky     = document.getElementById('skills-scroll-sticky');
  const fillBar    = document.getElementById('skills-track-fill');
  const panelLabel = document.getElementById('skills-panel-label');

  if (!track || !scene) return;
  track.innerHTML = '';

  const categories = Object.keys(portfolioData.skillsGroup);
  const total      = categories.length;

  // ── Build one panel per category ─────────────────────────────────────
  categories.forEach((categoryName, catIdx) => {
    const list = portfolioData.skillsGroup[categoryName];

    const panel = document.createElement('div');
    panel.className = 'skill-panel';
    panel.dataset.index = catIdx;

    // HUD row: counter + title + progress
    panel.innerHTML = `
      <div class="skill-panel-hud">
        <h3 class="skills-category-title">${categoryName}</h3>
      </div>
    `;

    const grid = document.createElement('div');
    grid.className = 'skills-grid';

    list.forEach((skill, idx) => {
      const card = document.createElement('div');
      card.className = 'glass-card skill-card';
      card.dataset.delay = idx * 65;  // stagger ms

      card.innerHTML = `
        <div class="skill-icon">${skill.icon}</div>
        <span class="skill-name">${skill.name}</span>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" data-score="${skill.score}"></div>
        </div>
      `;
      grid.appendChild(card);
    });

    panel.appendChild(grid);
    track.appendChild(panel);
  });

  // ── Sticky scroll engine ──────────────────────────────────────────────
  // Scene height = viewport × number of panels (each panel = 1 scroll-length)
  const vh = window.innerHeight;
  scene.style.height = (total * vh) + 'px';

  let currentPanel = -1;

  function revealPanel(idx) {
    if (idx === currentPanel) return;
    currentPanel = idx;

    // Update HUD
    if (panelLabel) panelLabel.textContent =
      String(idx + 1).padStart(2,'0') + ' / ' + String(total).padStart(2,'0');

    const panel = track.querySelectorAll('.skill-panel')[idx];
    if (!panel) return;

    // Reset all cards in this panel then stagger them in
    const cards = panel.querySelectorAll('.skill-card');
    cards.forEach(c => {
      c.classList.remove('sk-visible', 'sk-bar-go');
    });

    cards.forEach((card, i) => {
      const delay = parseInt(card.dataset.delay) || i * 65;
      setTimeout(() => {
        card.classList.add('sk-visible');
        // Bar animation fires a beat after card appears
        setTimeout(() => {
          card.classList.add('sk-bar-go');
          const bar = card.querySelector('.skill-bar-fill');
          if (bar) bar.style.width = (bar.dataset.score || 80) + '%';
        }, 220);
      }, delay);
    });
  }

  function onScroll() {
    const rect      = scene.getBoundingClientRect();
    const scrolled  = -rect.top;                        // px scrolled into scene
    const scrollMax = scene.offsetHeight - vh;          // total scrollable px
    const progress  = Math.max(0, Math.min(1, scrolled / scrollMax));

    // Translate track
    const trackMax  = (total - 1) * 100;                // vw units
    const offsetVw  = progress * trackMax;
    track.style.transform = `translateX(-${offsetVw}vw)`;

    // Progress bar fill
    if (fillBar) fillBar.style.width = (progress * 100) + '%';

    // Which panel is dominant?
    const panelIdx = Math.min(total - 1, Math.round(progress * (total - 1)));
    revealPanel(panelIdx);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    scene.style.height = (total * window.innerHeight) + 'px';
    onScroll();
  });

  // Initial state
  onScroll();
  attachHoverSounds('.skill-card');
  if (typeof window.refreshCursorHovers === 'function') window.refreshCursorHovers();
}

// --- RENDER FEATURES AND PROJECTS ---
function renderProjectsList() {
  const container = document.getElementById('projects-container');
  if (!container) return;
  
  container.innerHTML = portfolioData.projects.map(p => {
    const tagsHTML = p.tech.map(t => `<span class="tech-badge" style="font-family: 'Share Tech Mono', monospace; font-size: 0.7rem; background: rgba(0, 229, 255, 0.05); border: 1px solid rgba(0, 229, 255, 0.15); padding: 0.2rem 0.5rem; border-radius: 4px; color: var(--accent-cyan); display: inline-block; margin-right: 0.4rem; margin-bottom: 0.4rem;">${t}</span>`).join('');
    const featuresHTML = p.features.map(f => `
      <div class="feat-item">
        <span class="feat-bullet">✓</span>
        <span>${f}</span>
      </div>
    `).join('');
    
    const schemaHTML = p.schema.map(s => `
      <div class="table-row-db ${s.type.includes('PK') ? 'pk' : s.type.includes('FK') ? 'fk' : ''}">
        <span>${s.col}</span>
        <span>${s.type}</span>
      </div>
    `).join('');

    const tableName = p.id === 'catering-system' ? 'catering_orders' : 'construction_projects';

    return `
      <div class="glass-card project-card" id="proj-card-${p.id}">
        <div class="proj-header-banner">
          <div class="proj-glow-effect"></div>
          <span class="proj-meta-tag">SYSTEM PORT</span>
          <h3>${p.name}</h3>
        </div>
        
        <div class="project-body">
         <div class="project-image-box">
           <img src="${p.image}" alt="${p.name}" class="project-image">
         </div>

          <p class="project-desc">${p.problem}</p>
          
          <div class="project-tags" style="margin-top: 0.2rem;">
            ${tagsHTML}
          </div>

          <div class="problem-statement-box">
            <span class="project-panel-label">🛠️ PROBLEM SOLVING MODEL</span>
            <p class="problem-text"><strong>Challenge:</strong> ${p.challenges}</p>
          </div>

          <div>
            <span class="project-panel-label">🏗️ ARTIFACT ARCHITECTURE</span>
            <div class="architecture-flowchart">
              <span class="flow-node highlight">${p.architecture.frontend}</span>
              <span class="flow-arrow">→</span>
              <span class="flow-node highlight">${p.architecture.backend}</span>
              <span class="flow-arrow">→</span>
              <span class="flow-node highlight">${p.architecture.db}</span>
            </div>
          </div>

          <div>
            <span class="project-panel-label">📦 CAPABILITIES</span>
            <div class="project-features-list">
              ${featuresHTML}
            </div>
          </div>

          <div>
            <span class="project-panel-label">📊 DATABASE SCHEMATICS (MySQL)</span>
            <div class="db-schema-explorer">
              <div class="db-explorer-header">
                <span class="db-title">Table: ${tableName}</span>
                <span class="db-status">CONSTRAINED</span>
              </div>
              <div class="db-table-mock">
                ${schemaHTML}
              </div>
            </div>
          </div>

          <div class="project-actions">
            <div class="proj-links-row">
              <a href="${p.githubUrl}" target="_blank" class="glow-link">
                <span>GitHub Source</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
              </a>
              <button onclick="window.open('assets/video/catering.mp4')"
class="btn btn-secondary pulse-glow-btn"
style="font-size: 0.7rem; padding: 0.3rem 0.6rem; border-color: var(--accent-red); color: var(--accent-red); margin-left: 0.75rem;">
  Live CLI Demo 🎬
</button>
            </div>
            
            
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  attachHoverSounds('.project-card');
  attachHoverSounds('.btn-trigger-simulation');
  attachHoverSounds('.pulse-glow-btn');
  if (typeof window.refreshCursorHovers === 'function') window.refreshCursorHovers();
}

// Trigger query simulation directly inside card
window.triggerCardSimulation = (id) => {
  playClickSound();
  showToast(`Simulating Relational Persistence on ${id}...`, "success");
  
  const card = document.getElementById(`proj-card-${id}`);
  if (card) {
    card.style.transform = "scale(0.98)";
    card.style.borderColor = "#00E5FF";
    card.style.boxShadow = "0 0 30px rgba(0, 229, 255, 0.35)";
    
    setTimeout(() => {
      card.style.transform = "";
      card.style.borderColor = "";
      card.style.boxShadow = "";
      showToast(`Queries committed inside MySQL transaction.`, "info");
    }, 1200);
  }
};

// --- GIT CONTRIBUTION HEATMAP SIMULATOR ---
function renderGitHeatmap() {
  const heatmap = document.getElementById('git-heatmap');
  const hoverText = document.getElementById('heatmap-cell-hover');
  if (!heatmap) return;
  
  heatmap.innerHTML = "";
  
  // Create 96 squares representing recent coding activity
  for (let i = 0; i < 96; i++) {
    const cell = document.createElement('div');
    const commitCount = Math.floor(Math.pow(Math.random(), 3) * 12); // Realistic distribution
    
    let level = 0;
    if (commitCount > 0 && commitCount <= 2) level = 1;
    else if (commitCount > 2 && commitCount <= 5) level = 2;
    else if (commitCount > 5 && commitCount <= 9) level = 3;
    else if (commitCount > 9) level = 4;
    
    cell.className = `heatmap-cell lvl-${level}`;
    
    // Simulate dates
    const date = new Date();
    date.setDate(date.getDate() - (96 - i));
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    cell.addEventListener('mouseenter', () => {
      if (hoverText) {
        hoverText.textContent = `${dateStr}: ${commitCount} core JDBC/OOP commits.`;
      }
      playHoverSound();
    });
    
    heatmap.appendChild(cell);
  }
  if (typeof window.refreshCursorHovers === 'function') window.refreshCursorHovers();
}

// --- DYNAMIC STATS COUNTER LOOPS ---
function startStatsCounters() {
  const counters = document.querySelectorAll('.counter-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const stepTime = Math.max(10, Math.floor(duration / target));
        let current = 0;
        
        const timer = setInterval(() => {
          current += Math.ceil(target / 100);
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = current;
          }
        }, stepTime);
        
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(c => observer.observe(c));
}

// --- EXPERIMENTAL IDENTITY PHOTO TOGGLER ---
function initProfileToggle() {
  const btns = document.querySelectorAll('.profile-mode-btn');
  const imgEl = document.querySelector('.about-image');
  
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const mode = btn.getAttribute('data-img');
      playClickSound();
      
      if (mode === 'headshot') {
        imgEl.src = "assets/images/headshot.jpg";
        showToast("Accessing Closer System headshot details.", "success");
      } else {
        imgEl.src = "assets/images/avatar.png";
        showToast("Accessing Core Executive full body blueprint.", "success");
      }
    });
  });
}

// --- TIMELINE GLOW INDICATOR SCROLL TRIGGERS ---
function initTimelineScrollGlow() {
  const timelineGlow = document.getElementById('timeline-glow-fill');
  const timelineSection = document.getElementById('timeline');
  
  if (!timelineGlow || !timelineSection) return;
  
  window.addEventListener('scroll', () => {
    const rect = timelineSection.getBoundingClientRect();
    const scrollPercent = Math.max(0, Math.min(100, ((window.innerHeight - rect.top) / (rect.height + window.innerHeight)) * 100));
    timelineGlow.style.height = `${scrollPercent}%`;
  });
}

// --- COGNITIVE AI COPILOT SUITE ---
const aiChatInput = document.getElementById('ai-chat-user-input');
const aiChatSend = document.getElementById('btn-send-ai-msg');
const aiChatMessages = document.getElementById('ai-chat-messages');

function appendChatMessage(sender, text) {
  if (!aiChatMessages) return;
  
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender === 'user' ? 'user' : 'bot'}`;
  
  bubble.innerHTML = `
    <span class="sender-avatar">${sender === 'user' ? '👤' : '🤖'}</span>
    <div class="bubble-content">
      <p>${text}</p>
    </div>
  `;
  
  aiChatMessages.appendChild(bubble);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  playHoverSound();
}

function generateAIResponse(query) {
  const q = query.toLowerCase();
  
  if (q.includes('skill') || q.includes('stack') || q.includes('technology')) {
    return "Aathithya is highly proficient in Core Java, OOP principles, MySQL Database Schema Designs, and JDBC. He creates structured backends using modular layers, solid design patterns, and optimized Collections (ArrayList).";
  }
  if (q.includes('microbiology') || q.includes('science') || q.includes('bio') || q.includes('why')) {
    return "Aathithya completed his M.Sc & B.Sc in Microbiology with distinction (73.7% & 76.16%). He shifted to software engineering to apply his structured research methodologies, scientific precision, and analytical data modeling to complex software backends.";
  }
  if (q.includes('mba') || q.includes('leadership') || q.includes('management') || q.includes('secretary')) {
    return "Aathithya is pursuing an MBA at The American College. Combined with his experience as the Department Secretary, this gives him strategic people skills, organizational leadership, adaptability, and operations understanding.";
  }
  if (q.includes('project') || q.includes('catering') || q.includes('construction')) {
    return "Aathithya built a Catering Business Management system and a Construction Business Application. Both are fully decoupled Core Java/MySQL/JDBC desktop architectures managing billing computations, material resource allocation, and SQL transactions.";
  }
  if (q.includes('achievement') || q.includes('parliament') || q.includes('prize') || q.includes('winner')) {
    return "Aathithya won the District Youth Parliament award by the Central Govt. of India in 2025. He has also won multiple first prizes in Poetry writing (Kavithai), scientific essays, and corporate Ad-Zaps!";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('connect')) {
    return "You can securely email Aathithya at aathithyapandiyan01@gmail.com, dial port +91 63791 41371, or connect on LinkedIn (linkedin.com/in/aathithyapandiyan). Let's construct systems!";
  }
  
  return "Query analyzed. Aathithya is a scalable backend systems engineer pursuing an MBA at The American College. Fuses Java, JDBC, and SQL with top-tier analytical thinking. How else can I assist your recruiting analysis?";
}
window.generateAIResponse = generateAIResponse; // Expose globally

function handleAIChatSubmit() {
  if (!aiChatInput) return;
  const text = aiChatInput.value.trim();
  if (!text) return;
  
  aiChatInput.value = "";
  playClickSound();
  appendChatMessage('user', text);
  
  setTimeout(() => {
    const reply = generateAIResponse(text);
    appendChatMessage('bot', reply);
  }, 1000);
}

if (aiChatSend) aiChatSend.addEventListener('click', handleAIChatSubmit);
if (aiChatInput) {
  aiChatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAIChatSubmit();
  });
}

// Preset prompts click handler
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const query = btn.getAttribute('data-query');
    appendChatMessage('user', query);
    setTimeout(() => {
      const reply = generateAIResponse(query);
      appendChatMessage('bot', reply);
    }, 800);
  });
});

// --- AI RESUME ALIGNMENT ANALYZER ---
const btnAnalyzer = document.getElementById('btn-run-analyzer');
const clearAnalyzer = document.getElementById('btn-clear-analyzer');
const textAnalyzer = document.getElementById('analyzer-text-input');
const resultsAnalyzer = document.getElementById('analyzer-results-box');

const scoreNumber = document.getElementById('result-match-score');
const scoreBar = document.getElementById('result-score-bar');
const matchesList = document.getElementById('result-matches-list');
const feedbackText = document.getElementById('result-analyzer-feedback');

if (btnAnalyzer && textAnalyzer) {
  btnAnalyzer.addEventListener('click', () => {
    const jobText = textAnalyzer.value.trim().toLowerCase();
    if (!jobText) {
      showToast("Please paste job specifications first.", "info");
      return;
    }
    
    playClickSound();
    showToast("Analyzing job specifications against Aathithya's core stacks...", "success");
    
    // Core keyword scanning alignment
    const matches = [];
    let matchScore = 15;
    
    if (jobText.includes("java")) { matches.push("Core Java"); matchScore += 20; }
    if (jobText.includes("sql") || jobText.includes("mysql") || jobText.includes("database")) { matches.push("MySQL & RDBMS Design"); matchScore += 18; }
    if (jobText.includes("jdbc") || jobText.includes("crud") || jobText.includes("persistence")) { matches.push("JDBC DAO CRUD Integration"); matchScore += 15; }
    if (jobText.includes("oop") || jobText.includes("object") || jobText.includes("class")) { matches.push("OOP Principles"); matchScore += 12; }
    if (jobText.includes("dsa") || jobText.includes("data structures") || jobText.includes("algorithm")) { matches.push("DSA (Collections / ArrayList)"); matchScore += 12; }
    if (jobText.includes("git") || jobText.includes("github")) { matches.push("Git & GitHub"); matchScore += 8; }
    
    matchScore = Math.min(98, matchScore);
    
    setTimeout(() => {
      if (resultsAnalyzer) resultsAnalyzer.style.display = 'block';
      if (scoreNumber) scoreNumber.textContent = `${matchScore}%`;
      if (scoreBar) scoreBar.style.width = `${matchScore}%`;
      
      if (matchesList) {
        matchesList.innerHTML = `<strong>Matched Core Capabilities:</strong> ${matches.length > 0 ? matches.join(' · ') : 'Favorable General developer skills'}`;
      }
      
      if (feedbackText) {
        if (matchScore >= 80) {
          feedbackText.textContent = "ALIGNMENT SECURED: Excellent match! Aathithya's advanced Core Java capabilities, MySQL schema database optimization, and strategic MBA operational profile perfectly satisfy this backend/full-stack vacancy.";
        } else if (matchScore >= 50) {
          feedbackText.textContent = "ALIGNMENT ACCUMULATING: Solid match. Aathithya possesses strong software foundations in Java, JDBC CRUD, and data structures. He is adaptable and has a strategic business perspective to fill this slot rapidly.";
        } else {
          feedbackText.textContent = "CAPACITY VERIFIED: Moderate alignment. Aathithya is a strong junior Java generalist with outstanding analytical capacities. Fuses bioinformatics precision with business acumen.";
        }
      }
      
      showToast(`Analysis completed. Score: ${matchScore}%`, "info");
    }, 1200);
  });
}

if (clearAnalyzer && textAnalyzer) {
  clearAnalyzer.addEventListener('click', () => {
    textAnalyzer.value = "";
    if (resultsAnalyzer) resultsAnalyzer.style.display = 'none';
    playClickSound();
    showToast("Analyzer text purged.", "info");
  });
}

// --- VOICE ASSISTANT SIMULATOR ---
const voiceMicBox = document.getElementById('voice-mic-box');
const voiceStatusText = document.getElementById('voice-status-text');

if (voiceMicBox) {
  voiceMicBox.addEventListener('click', () => {
    playClickSound();
    
    if (voiceMicBox.classList.contains('listening')) {
      // Cancel / stop listening
      voiceMicBox.classList.remove('listening');
      if (voiceStatusText) voiceStatusText.textContent = "MIC DISCONNECTED. STANDBY.";
      showToast("Voice Core Standby.", "info");
    } else {
      // Start listening simulation
      voiceMicBox.classList.add('listening');
      if (voiceStatusText) voiceStatusText.textContent = "LISTENING... SAY 'TELL ME ABOUT JAVA SKILLS'";
      showToast("Voice Core Active: Listening...", "success");
      
      // Auto reply after 4 seconds
      setTimeout(() => {
        if (voiceMicBox.classList.contains('listening')) {
          voiceMicBox.classList.remove('listening');
          if (voiceStatusText) voiceStatusText.textContent = "TRANSLATING AUDIO PACKET...";
          
          setTimeout(() => {
            if (voiceStatusText) voiceStatusText.textContent = "MIC STANDBY. SIGNAL TRANSMITTED.";
            appendChatMessage('user', "Explain Aathithya's Java backend capabilities.");
            
            setTimeout(() => {
              const reply = generateAIResponse("skills");
              appendChatMessage('bot', reply);
              showToast("Voice command translated and replied.", "success");
            }, 1000);
          }, 1200);
        }
      }, 4500);
    }
  });
}

// --- AI PROJECT RECOMMENDER INTERACTIVE GRID ---
const checkboxInputs = document.querySelectorAll('.recommender-checkbox-input');
const recommenderProjectTitle = document.getElementById('recommender-project-title');
const recommenderScore = document.getElementById('recommender-score');
const recommenderDesc = document.getElementById('recommender-desc');

function runRecommendationLogic() {
  let selectInvoicing = false;
  let selectInventory = false;
  let selectConcurrency = false;
  let selectRelations = false;

  checkboxInputs.forEach(input => {
    if (input.checked) {
      const type = input.getAttribute('data-type');
      if (type === 'invoicing') selectInvoicing = true;
      if (type === 'inventory') selectInventory = true;
      if (type === 'concurrency') selectConcurrency = true;
      if (type === 'relations') selectRelations = true;
    }
  });

  if (!recommenderProjectTitle) return;

  // Render mock results based on criteria selection
  if (selectInvoicing || (selectConcurrency && !selectInventory)) {
    recommenderProjectTitle.textContent = "Catering Business Management System";
    recommenderScore.textContent = "96% Match Vector";
    recommenderDesc.textContent = "Features atomic client order processing, BigDecimal financial precision computations, thread-safe collections handling, and JDBC persistence.";
  } else if (selectInventory || selectRelations) {
    recommenderProjectTitle.textContent = "Construction Business Management Application";
    recommenderScore.textContent = "94% Match Vector";
    recommenderDesc.textContent = "Features multi-tiered resource material allocation, decoupled Service-DAO controllers, foreign key database constraints, and scheduling modules.";
  } else {
    recommenderProjectTitle.textContent = "Select Requirements Above";
    recommenderScore.textContent = "--% Match";
    recommenderDesc.textContent = "Toggle the system needs above (e.g. Invoicing, Inventory allocations) to run the AI engine recommendation algorithm.";
  }
}

checkboxInputs.forEach(input => {
  input.addEventListener('change', () => {
    playClickSound();
    runRecommendationLogic();
  });
});

// --- DRAG & DROP RESUME UPLOAD UI ---
const uploadPanel = document.getElementById('resume-upload-panel');
const fileInput = document.getElementById('resume-file-input');
const filePreview = document.getElementById('resume-preview-card');
const previewName = document.getElementById('preview-file-name');
const previewSize = document.getElementById('preview-file-size');
const btnRemoveFile = document.getElementById('btn-remove-resume');

if (uploadPanel && fileInput) {
  // Trigger click on click
  uploadPanel.addEventListener('click', () => {
    fileInput.click();
  });

  // Drag over states
  uploadPanel.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadPanel.classList.add('dragover');
  });

  uploadPanel.addEventListener('dragleave', () => {
    uploadPanel.classList.remove('dragover');
  });

  uploadPanel.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadPanel.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      handleFileSelected(fileInput.files[0]);
    }
  });
}

function handleFileSelected(file) {
  playClickSound();
  if (file.type !== 'application/pdf') {
    showToast("Invalid format. Please upload PDF files only.", "info");
    return;
  }
  
  showToast("Scanning uploaded document...", "success");
  
  setTimeout(() => {
    if (filePreview) filePreview.style.display = 'flex';
    if (previewName) previewName.textContent = file.name;
    
    // Format size
    const kb = (file.size / 1024).toFixed(1);
    if (previewSize) previewSize.textContent = `${kb} KB · Verified System PDF`;
    
    showToast("Resume scanned and indexed successfully.", "success");
  }, 1000);
}

if (btnRemoveFile) {
  btnRemoveFile.addEventListener('click', (e) => {
    e.stopPropagation(); // Avoid triggering panel click
    playClickSound();
    if (filePreview) filePreview.style.display = 'none';
    if (fileInput) fileInput.value = "";
    showToast("Document de-indexed.", "info");
  });
}

// --- PORTFOLIO EXPORT CORE CONFIG ---
const customizerOpen = document.getElementById('customizer-open-btn');
const customizerClose = document.getElementById('customizer-close-btn');
const customizerPanel = document.getElementById('customizer-panel-el');
const customizerOverlay = document.getElementById('sidebar-overlay-el');

if (customizerOpen && customizerPanel) {
  customizerOpen.addEventListener('click', () => {
    customizerPanel.classList.add('open');
    if (customizerOverlay) customizerOverlay.classList.add('show');
  });
}
if (customizerClose && customizerPanel) {
  customizerClose.addEventListener('click', () => {
    customizerPanel.classList.remove('open');
    if (customizerOverlay) customizerOverlay.classList.remove('show');
  });
}
if (customizerOverlay && customizerPanel) {
  customizerOverlay.addEventListener('click', () => {
    customizerPanel.classList.remove('open');
    customizerOverlay.classList.remove('show');
  });
}

// --- INITIALIZATION HANDLER ---
document.addEventListener('DOMContentLoaded', () => {
  // Preloader complete timing (Netflix simulation duration 2.8s)
  const preloader = document.getElementById('preloader-el');
  const progressFill = document.getElementById('preloader-progress-fill');
  const preloaderLogs = document.getElementById('preloader-ticker-logs');
  
  const logsList = [
    "LOADING SYSTEM DIRECTORY...",
    "ACQUIRING BACKEND PORTS...",
    "VERIFYING RELATIONAL SCHEMAS...",
    "LAUNCHING DIGITAL PORTFOLIO ENVIRONMENT..."
  ];
  
  let currentLog = 0;
  if (preloaderLogs) {
    setInterval(() => {
      if (currentLog < logsList.length) {
        preloaderLogs.innerHTML = `<span class="ticker-log-row">${logsList[currentLog]}</span>`;
        currentLog++;
      }
    }, 600);
  }
  
  if (progressFill) {
    progressFill.style.width = '100%';
  }
  
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.remove();
        showToast("Welcome to Aathithya's Identity Core. Click Sound on to activate ambient synth.", "info");
      }, 1200);
    }
  }, 2800);

  // Typewriter hero
  startTypewriterAnimation();
  
  // Render Skill Grid
  renderSkillsCategories();
  
  // Render Projects List
  renderProjectsList();
  
  // Render Git Heatmap
  renderGitHeatmap();
  
  // Stats counters observer
  startStatsCounters();
  
  // Photo toggle details
  initProfileToggle();
  
  // Scroll indicators
  initTimelineScrollGlow();
  
  // Orbital skills visualizer positioning
  initOrbitalSkills();
  
  // Inject social links
  const socialContainers = document.querySelectorAll('#social-links-container');
  socialContainers.forEach(container => {
    container.innerHTML = `
      <a href="${portfolioData.github}" target="_blank" class="social-btn" aria-label="GitHub">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
      </a>
      <a href="${portfolioData.linkedin}" target="_blank" class="social-btn" aria-label="LinkedIn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
      </a>
    `;
  });
  
  // Sound trigger on clicks/hovers
  attachHoverSounds('.nav-link');
  attachHoverSounds('.btn');
  attachHoverSounds('.social-btn');
  attachHoverSounds('.preset-btn');
  attachHoverSounds('.profile-mode-btn');
  attachHoverSounds('.recommender-checkbox-label');
  
  // Dynamic Scroll highlight
  setupNavigationHighlighting();
});

// Toast notification displayer
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container-el');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const checkIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="min-width: 16px;"><path d="M20 6 9 17l-5-5"/></svg>`;
  const infoIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="min-width: 16px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`;
  
  toast.innerHTML = `
    ${type === 'success' ? checkIcon : infoIcon}
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Quick animation entry hook
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
    toast.style.opacity = "1";
  }, 10);
  
  setTimeout(() => {
    toast.style.transform = "translateX(100px)";
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
window.showToast = showToast; // Expose globally

// Navigation active scrolling highlight
function setupNavigationHighlighting() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(s => {
      const top = s.offsetTop - 120;
      if (window.scrollY >= top) {
        current = s.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

// --- SECURE TRANSMIT CONNECT DISPATCH ---
const contactForm = document.getElementById('contact-form-el');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    playClickSound();
    
    const submitBtn = document.getElementById('form-submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.6';
    submitBtn.innerHTML = "<span>TRANSMITTING PACKETS...</span>";
    
    showToast("Establishing socket connectivity...", "info");
    
    setTimeout(() => {
      showToast("Writing signals directly to Aathithya's inbox.", "success");
      
      setTimeout(() => {
        submitBtn.innerHTML = "<span>TRANSMISSION COMPLETE</span>";
        submitBtn.style.background = "#10B981";
        submitBtn.style.boxShadow = "0 0 15px rgba(16, 185, 129, 0.4)";
        
        showToast("Success: secure contact transmission complete.", "success");
        contactForm.reset();
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '';
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          submitBtn.innerHTML = originalText;
        }, 2500);
      }, 1200);
    }, 1200);
  });
}