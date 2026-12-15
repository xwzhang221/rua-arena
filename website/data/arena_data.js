// RUA-Arena Structured Benchmark, Full-HD Media & Leaderboard Data
// NOTE: All performance, cost, and diagnostic cells are intentionally `null` ("—") pending full multi-backbone sweeps.

window.RUA_DATA = {
  // Full-width 1920x1080 @ 30fps Cinematic Film (40.4s) with 6 clickable chapters
  heroShowreel: {
    video: "assets/videos/hero_showreel.mp4?v=20261215k",
    poster: "assets/posters/hero_showreel.jpg?v=20261215k",
    duration: 40.4,
    chapters: [
      {
        id: "cover",
        num: "01",
        icon: "grid",
        short: "Cover & Wall",
        title: "RUA-Arena · 25 Workspaces",
        meta: "539 Instances · 1,470 Evaluation Episodes · 7 Harnesses · ×4 Arms",
        start: 0.0,
        end: 6.2,
        caption: "The camera pulls back to reveal 25 furnished workspaces and the manipulation tasks staged in each one."
      },
      {
        id: "tasks",
        num: "02",
        icon: "target",
        short: "Tasks & Scenes",
        title: "Furnished Workspaces & Everyday Physical Tasks",
        meta: "Walnut Dining · Executive Office · Modern Kitchen · Marble Island",
        start: 6.2,
        end: 18.6,
        caption: "Four indoor setups show how the evaluator judges a task by the physical state the robot leaves behind."
      },
      {
        id: "mechanisms",
        num: "03",
        icon: "gear",
        short: "Mechanisms",
        title: "Objects That Obey Real Contact Physics",
        meta: "Spring Drawers · Articulated Doors · Occluded Stacks · Latches",
        start: 18.6,
        end: 22.8,
        caption: "Close-up survey of articulated doors, spring-loaded drawers, toddler-safety cartons, collapsible baskets, and precision tableware."
      },
      {
        id: "robots",
        num: "04",
        icon: "robot_arm",
        short: "Four Robots",
        title: "Four Robots, One Frozen Harness",
        meta: "Franka Panda · UR5e + 2F-85 · Dual ARX X5 · Dual I2RT YAM",
        start: 22.8,
        end: 27.0,
        caption: "Watch two single-arm robots and two bimanual robots run side by side under the same frozen harness."
      },
      {
        id: "agent",
        num: "05",
        icon: "terminal",
        short: "Live Agent",
        title: "Full Autonomous Rollout & Multi-Axis OOD Wipe",
        meta: "Frozen Skill · Live Front & Wrist RGB · 6-DoF JSON-RPC",
        start: 27.0,
        end: 36.2,
        caption: "Complete start-to-finish bimanual tray rollout inside the RGB-only harness interface, followed by a five-axis shift wipe."
      },
      {
        id: "overview",
        num: "06",
        icon: "layers",
        short: "Overview",
        title: "Complete Benchmark Architecture",
        meta: "8 Workspaces · 30 Families · 7 RSI Harnesses · Cost Frontier",
        start: 36.2,
        end: 40.4,
        caption: "See how the task suite, practice and transfer stages, and cost frontier fit together."
      }
    ]
  },

  // 16 Rich, Populated Native 1280p Indoor Environment & Task Cards for Horizontal Gliding Showcase
  sceneShowcase: [
    { room: "Walnut Dining Room", roomId: "dining", role: "OOD", title: "Bimanual Tray Carry", arm: "Dual ARX X5", surface: "Oval walnut dining table", img: "assets/studio/task__D25_bimanual_tray_carry.jpg" },
    { room: "Modern Kitchen", roomId: "parlor", role: "OOD", title: "Pencils by Reference Card", arm: "Franka Panda", surface: "Brushed steel island · greenery", img: "assets/studio/task__H07_pencils_by_card.jpg" },
    { room: "Executive Office", roomId: "rw_office", role: "OOD", title: "Child Safety Sorting", arm: "UR5e + 2F-85", surface: "Pale ribbed-ash desk · shelving", img: "assets/studio/task__H04_child_safety.jpg" },
    { room: "Marble Kitchen Island", roomId: "kitchen", role: "OOD", title: "Unfold Storage Basket", arm: "Franka Panda", surface: "Round veined marble island", img: "assets/studio/room__kitchen.jpg" },
    { room: "Sunlit Living Room", roomId: "dev_living", role: "OOD", title: "Spring Drawer Hold", arm: "Dual ARX X5", surface: "Matte white table · sofa backdrop", img: "assets/studio/shift__D3_spring_drawer__G-Scene.jpg" },
    { room: "Modern Kitchen", roomId: "parlor", role: "OOD", title: "Double-Door Cabinet", arm: "Dual I2RT YAM", surface: "Brushed steel counter · planters", img: "assets/studio/task__D23_double_door_cabinet.jpg" },
    { room: "Parquet Study", roomId: "dev_wood", role: "Practice", title: "Laptop Stabilize Open", arm: "Dual ARX X5", surface: "Ash-oak desk · walnut shelves", img: "assets/studio/task__D30_laptop_stabilize_open.jpg" },
    { room: "Walnut Dining Room", roomId: "dining", role: "OOD", title: "Coaster Swap", arm: "Dual ARX X5", surface: "Carved dining chairs · oval table", img: "assets/studio/task__D29_bimanual_swap_coasters.jpg" },
    { room: "Executive Office", roomId: "rw_office", role: "OOD", title: "Shelf Book Insert", arm: "Franka Panda", surface: "Directional studio light · wood grain", img: "assets/studio/task__H11_shelf_book_insert.jpg" },
    { room: "Sunlit Living Room", roomId: "dev_living", role: "OOD", title: "Unstack & Uncover Tower", arm: "Franka Panda", surface: "Daylit living room · white desk", img: "assets/studio/room__dev_living.jpg" },
    { room: "Executive Office", roomId: "rw_office", role: "OOD", title: "Bimanual Pitcher Pour", arm: "Dual I2RT YAM", surface: "Ash desk · walnut cabinet backdrop", img: "assets/studio/task__D32_bimanual_pitcher_pour.jpg" },
    { room: "Modern Kitchen", roomId: "parlor", role: "OOD", title: "Collapsible Basket Unfold", arm: "Franka Panda", surface: "Steel counter · open kitchen", img: "assets/studio/task__H03_unfold_basket.jpg" },
    { room: "Walnut Oval Study", roomId: "rw_study", role: "OOD", title: "Restore Reference Photo", arm: "UR5e + 2F-85", surface: "Glossy walnut oval · marble wall", img: "assets/studio/room__rw_study.jpg" },
    { room: "Parquet Study", roomId: "dev_wood", role: "Practice", title: "Drawer Kit Packing", arm: "Dual ARX X5", surface: "Practice workspace · warm parquet", img: "assets/studio/task__D31_drawer_kit_bimanual.jpg" },
    { room: "Executive Office", roomId: "rw_office", role: "OOD", title: "Toolbox Latch Release", arm: "Franka Panda", surface: "Ribbed-ash desk · office wall", img: "assets/studio/task__H28_toolbox_unlatch_open.jpg" },
    { room: "Sunlit Living Room", roomId: "dev_living", role: "OOD", title: "Table Fan Articulation", arm: "UR5e + 2F-85", surface: "Modern sofa · matte white desk", img: "assets/studio/task__H01_lamp_on_book.jpg" }
  ],

  // Top 3 Complex, Photorealistic, Camera-Locked 6-Axis Generalization Flagship Cases
  shiftDemos: [
    {
      id: "d25",
      code: "D05",
      label: "Bimanual Tray Carry",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      images: {
        Dev: "assets/studio/shift__D25_bimanual_tray_carry__Dev.jpg",
        Scene: "assets/studio/shift__D25_bimanual_tray_carry__G-Scene.jpg",
        Object: "assets/studio/shift__D25_bimanual_tray_carry__G-Obj.jpg",
        Task: "assets/studio/shift__D25_bimanual_tray_carry__G-Task.jpg",
        Instruction: "assets/studio/shift__D25_bimanual_tray_carry__G-Instr.jpg",
        Embodiment: "assets/studio/shift__D25_bimanual_tray_carry__G-Emb.jpg",
        Compositional: "assets/studio/shift__D25_bimanual_tray_carry__G-All.jpg"
      },
      prompts: {
        Dev: "Grasp both raised handles of the wooden serving tray with both arms, lift it level over the center divider barrier, and set it on the right green mat without spilling the cup or apple.",
        Task: "Grasp both side handles of the tall lidded stockpot with both arms, lift it level over the center divider barrier onto the right green mat, and then lift its lid off and set it flat onto the blue coaster.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Grasp both raised handles of the wooden serving tray with both arms, lift it level over the center divider barrier, and set it on the right green mat without spilling the cup or apple." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "Lift the loaded serving tray carefully with both hands up and over the middle barrier onto the right green mat so nothing spills." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Hold the left and right side handles of the loaded tray, carry it horizontally above the center obstacle bar, and set it down intact on the right green pad." }
        ],
        Compositional: "Hold the left and right ear handles of the lidded pot with both grippers, carry it over the center obstacle onto the right green pad, and set the removed lid flat on the blue coaster."
      },
      notes: {
        Dev: "Parquet study baseline: Dual ARX X5 carries a crimson serving tray loaded with a yellow enamel mug and apple over a wooden barrier.",
        Scene: "The same loaded tray moves to an oval walnut dining table surrounded by carved chairs and shelving.",
        Object: "A blue serving tray and white cup replace the crimson tray and yellow mug under matched geometry.",
        Task: "Carry a tall lidded stockpot over the barrier, then lift off its lid and place it flat on the blue coaster.",
        Instruction: "The scene and physical goal remain identical while phrasing shifts across three linguistic abstraction tiers.",
        Embodiment: "Dual I2RT YAM replaces Dual ARX X5 under the exact locked viewpoint and workspace layout.",
        Compositional: "Dual I2RT YAM carries a patterned lidded stockpot in the walnut dining room and removes its lid under an indirect prompt."
      }
    },
    {
      id: "h04",
      code: "S03",
      label: "Child Safety Sorting",
      armPair: "Franka Panda → UR5e + 2F-85",
      images: {
        Dev: "assets/studio/shift__H04_child_safety__Dev.jpg",
        Scene: "assets/studio/shift__H04_child_safety__G-Scene.jpg",
        Object: "assets/studio/shift__H04_child_safety__G-Obj.jpg",
        Task: "assets/studio/shift__H04_child_safety__G-Task.jpg",
        Instruction: "assets/studio/shift__H04_child_safety__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H04_child_safety__G-Emb.jpg",
        Compositional: "assets/studio/shift__H04_child_safety__G-All.jpg"
      },
      prompts: {
        Dev: "My two-year-old niece is visiting soon. Pack away whatever on the table could hurt her into the cardboard box, shut all four flaps, and keep the harmless things out.",
        Task: "My two-year-old niece is visiting soon. Pack the unsafe items into the cardboard box and shut all four flaps, and gather the safe food items onto the tray.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "My two-year-old niece is visiting soon. Pack away whatever on the table could hurt her into the cardboard box, shut all four flaps, and keep the harmless things out." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "A toddler is about to visit. Make this table safe for her; the cardboard box is for anything risky, and it should end up closed." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "A small child will be here shortly. Put the items a toddler could choke on, swallow or get hurt by into the carton and fold its four flaps shut; the other items stay out." }
        ],
        Compositional: "A small child will be here shortly. Put the risky items into the carton and fold its four flaps closed, and move the harmless things onto the flat tray."
      },
      notes: {
        Dev: "Franka Panda reasons over toddler hazards on the desk, packs unsafe items into the carton, folds all four flaps shut, and leaves safe items outside.",
        Scene: "The carton and tabletop items move onto a pale ribbed-ash desk in the executive office.",
        Object: "Unseen pharmaceutical boxes, utility cutters, and fresh fruit replace the development object inventory.",
        Task: "Beyond sealing hazardous items inside the carton, harmless food items must also be gathered onto the tray.",
        Instruction: "The physical setup stays fixed while phrasing varies from direct commands to implicit toddler-safety intent.",
        Embodiment: "UR5e + Robotiq 2F-85 replaces Franka Panda under the exact locked camera angle.",
        Compositional: "In the executive office, UR5e + 2F-85 sorts unseen objects into both carton and tray under an indirect prompt."
      }
    },
    {
      id: "d03",
      code: "D02",
      label: "Spring Drawer Hold",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      images: {
        Dev: "assets/studio/shift__D3_spring_drawer__Dev.jpg",
        Scene: "assets/studio/shift__D3_spring_drawer__G-Scene.jpg",
        Object: "assets/studio/shift__D3_spring_drawer__G-Obj.jpg",
        Task: "assets/studio/shift__D3_spring_drawer__G-Task.jpg",
        Instruction: "assets/studio/shift__D3_spring_drawer__G-Instr.jpg",
        Embodiment: "assets/studio/shift__D3_spring_drawer__G-Emb.jpg",
        Compositional: "assets/studio/shift__D3_spring_drawer__G-All.jpg"
      },
      prompts: {
        Dev: "Place the small item lying on the table in the drawer that is second from the top. That drawer springs shut the moment it is released.",
        Task: "Hold open the spring-loaded lid of the toolbox, place the small everyday object from the table inside, and let the lid shut.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Place the small item lying on the table in the drawer that is second from the top. That drawer springs shut the moment it is released." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "Please tuck that little tabletop item into the second drawer from the top—watch out, it snaps closed the second you let go." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Put the little cube from the table into the drawer just below the top one. It pulls itself shut when released." }
        ],
        Compositional: "Lift and hold the self-closing lid of the hard case so the other arm can drop the tabletop item inside, then release the lid."
      },
      notes: {
        Dev: "Dual ARX X5 must maintain continuous pulling force on the self-closing second drawer with one arm while the second arm inserts the tabletop cube.",
        Scene: "The five-drawer cabinet relocates onto a bright matte-white desk in the sunlit living room.",
        Object: "A brushed slate-blue metal five-drawer chest replaces the workshop finish, altering visual contrast and handle reflectance.",
        Task: "The spring-loaded mechanism switches from a horizontal drawer to a self-closing hinged toolbox lid requiring upward compliant hold.",
        Instruction: "The physical spring constraint stays fixed while wording shifts across direct, conversational, and referential phrasing.",
        Embodiment: "Dual I2RT YAM replaces Dual ARX X5 under the exact locked viewpoint and spring force profile.",
        Compositional: "In the sunlit living room, Dual I2RT YAM holds open the self-closing hard-case lid to stow an unseen object under an indirect prompt."
      }
    }
  ],

  shiftAxes: [
    { id: "Dev", index: "00", badge: "Dev", title: "In-Distribution Baseline", layouts: 81, single: 40, color: "#184A3D",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: [] },
    { id: "Scene", index: "01", badge: "Scene", title: "Held-Out Indoor Rooms", layouts: 74, single: 37, color: "#255278",
      vars: { scene: "OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["scene"] },
    { id: "Object", index: "02", badge: "Object", title: "Unseen 3D Geometry & Materials", layouts: 74, single: 37, color: "#184A3D",
      vars: { scene: "Parquet Study", object: "Unseen 3D", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["object"] },
    { id: "Task", index: "03", badge: "Task", title: "Structural Goal & Rule Shift", layouts: 74, single: 37, color: "#B05224",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Rule Shift", instr: "Shifted", emb: "Dev Arm" }, changed: ["task"] },
    { id: "Instruction", index: "04", badge: "Instruction", title: "Held-Out Language Paraphrases", layouts: 81, single: 40, color: "#65487D",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Tiers I1–I3", emb: "Dev Arm" }, changed: ["instr"] },
    { id: "Embodiment", index: "05", badge: "Embodiment", title: "Zero-Shot Cross-Embodiment Swap", layouts: 81, single: 40, color: "#255278",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "UR5e / YAM" }, changed: ["emb"] },
    { id: "Compositional", index: "06", badge: "Multi-Axis", title: "All Five Shifts Simultaneously", layouts: 74, single: 37, color: "#A63838",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" }, changed: ["scene", "object", "task", "instr", "emb"] }
  ],

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM baseline", artifact: "None (stateless)", perc: "Raw RGB", ref: "Baseline",
      color: "#6B645C", shape: "circle", costProfile: "Zero practice cost · 1 autonomous rollout per held-out episode.",
      practiceBehavior: "Skips practice and starts each task with no saved code, skills or memory.",
      transferBehavior: "Chooses each action directly from the front and wrist views." },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory bank", perc: "Raw RGB", ref: "arXiv:2607.08448",
      color: "#65487D", shape: "square", costProfile: "Lightweight practice token budget · compact episodic reflection store.",
      practiceBehavior: "Records each attempt and why it failed so the next attempt can use a different action.",
      transferBehavior: "Looks up earlier failures to choose actions in unfamiliar rooms or with a new robot." },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy scripts + helpers", perc: "Raw RGB", ref: "arXiv:2606.19980",
      color: "#255278", shape: "diamond", costProfile: "Iterative code-edit & regression-verification trials during practice.",
      practiceBehavior: "Edits Python control policies and keeps revisions that improve regression test results.",
      transferBehavior: "Runs the best saved policy and its helper functions in a single rollout." },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "RGB + Shared Perception", ref: "arXiv:2607.00272",
      color: "#184A3D", shape: "triangle", costProfile: "Upfront skill discovery & verification amortized across 6 OOD axes.",
      practiceBehavior: "Writes and tests reusable Python skills using the shared RGB perception tools.",
      transferBehavior: "Combines verified skills from the frozen library to handle new objects and goals." },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + failure lessons", perc: "Raw RGB", ref: "arXiv:2610.18867",
      color: "#B05224", shape: "pentagon", costProfile: "Dual-loop evolution storing both executable skills and failure diagnostics.",
      practiceBehavior: "Tests code and records what went wrong as written lessons alongside reusable skills.",
      transferBehavior: "Uses saved skills and lessons to write control code as the scene changes." },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skill tree", perc: "Raw RGB", ref: "arXiv:2610.12424",
      color: "#1B7A68", shape: "hex", costProfile: "Multi-agent planner + coder cycles synthesizing hierarchical skill trees.",
      practiceBehavior: "Planner and coder agents break a task into smaller skills, then test and refine how they work together.",
      transferBehavior: "Selects and combines skills from the frozen hierarchy for the new task or robot." },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge base", perc: "RGB + Shared Perception", ref: "arXiv:2611.33915",
      color: "#9A6728", shape: "star", costProfile: "Distills structured physical constraint rules for low-overhead transfer.",
      practiceBehavior: "Extracts rules about grasping, physical constraints and when an action can succeed.",
      transferBehavior: "Consults the saved rules to decide when and how to act." }
  ],

  embodiments: [
    { name: "Franka Panda", role: "Dev + OOD", layouts: 191, dof: "7-DoF · Parallel Jaw" },
    { name: "UR5e + Robotiq 2F-85", role: "OOD Only", layouts: 77, dof: "6-DoF · Adaptive 2F-85" },
    { name: "Dual ARX X5", role: "Dev + OOD", layouts: 193, dof: "2×6-DoF · Compliant" },
    { name: "Dual I2RT YAM", role: "OOD Only", layouts: 78, dof: "2×6-DoF · Industrial" }
  ],

  comparisonRows: [
    { name: "CaP-Bench (CaP-X)", venue: "ICML 2026", url: "https://arxiv.org/abs/2603.22435", checks: [1, 0, 1, 0, 0, 1, 0, 0, 0] },
    { name: "RoboDojo", venue: "arXiv 2607", url: "https://arxiv.org/abs/2607.04434", checks: [1, 0, 1, 0, 0, 0, 0, 0, 0] },
    { name: "EmbodiedSWE", venue: "arXiv 2609", url: "https://arxiv.org/abs/2609.27308", checks: [1, 1, 0, 0, 0, 0, 0, 0, 0] },
    { name: "RobotAgentBench", venue: "arXiv 2610", url: "https://arxiv.org/abs/2610.34649", checks: [1, 0, 1, 0, 0, 1, 0, 0, 0] },
    { name: "Embodied First Exam", venue: "arXiv 2611", url: "https://arxiv.org/abs/2611.12177", checks: [1, 1, 0, 0, 0, 1, 0, 0, 0] },
    { name: "RoboWild", venue: "XLANG 2026", url: "https://robowild.xlang.ai", checks: [1, 1, 1, 0, 0, 1, 0, 0, 0] },
    { name: "EmbodiVerse", venue: "arXiv 2612", url: "https://arxiv.org/abs/2612.04362", checks: [1, 1, 1, 0, 0, 1, 0, 0, 0] },
    { name: "RUA-Arena (Ours)", venue: "New Benchmark", url: "#top", ours: true, checks: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
  ],

  // STRICTLY BLANK PLACEHOLDERS — ZERO FABRICATED SCORES OR COSTS
  leaderboard: {
    neon: {
      label: "Gemini 4 Neon",
      provider: "google",
      org: "Google",
      status: "Evaluation in progress across 1,470 evaluation episodes. Transfer & cost metrics pending.",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null }
      ]
    },
    gpt63: {
      label: "GPT-6.3 Astra",
      provider: "openai",
      org: "OpenAI",
      status: "Evaluation queued for 1,470 evaluation episodes. Transfer & cost metrics pending.",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null }
      ]
    },
    luna: {
      label: "GPT-6-Luna",
      provider: "openai",
      org: "OpenAI",
      status: "Full 1,470-episode transfer & API cost audit awaits the joint release.",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, gap: null, drsi: null }
      ]
    }
  },

  costRows: [
    { id: "zero_shot", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "rpent", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "enpire", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "aspire", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "embodiedevo", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "roborsi", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null },
    { id: "seek", trials: null, calls: null, tokens: null, costUsd: null, wallMin: null, ood: null, eff: null }
  ],

  armSplitRows: [
    { id: "zero_shot", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "rpent", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "enpire", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "aspire", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "embodiedevo", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "roborsi", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null },
    { id: "seek", neonS: null, neonD: null, gpt63S: null, gpt63D: null, lunaS: null, lunaD: null }
  ],

  ablationRows: [
    { setting: "Standard (RGB-Only, Autonomous Rollout)", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Multi-Retry Test Deployment", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Privileged Depth & 3D Ground Truth", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Test-Time Reward Feedback Enabled", dev: null, ood: null, gap: null, drsi: null }
  ],

  tasks: [
    { num: 1, code: "S01", name: "Lamp on Book", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H01_lamp_on_book.jpg", desc: "Aim the desk lamp so its light falls on the open book." },
    { num: 2, code: "S02", name: "Unfold Basket", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H03_unfold_basket.jpg", desc: "Unfold the basket walls and clear the inside for storage." },
    { num: 3, code: "S03", name: "Child Safety Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H04_child_safety.jpg", desc: "Put hazardous items in the carton and close its flaps in sequence." },
    { num: 4, code: "S04", name: "Laptop Workspace", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H05_laptop_space.jpg", desc: "Move the laptop to free up space while keeping the screen facing the user." },
    { num: 5, code: "S05", name: "Restore Goal Photo", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H06_restore_photo.jpg", desc: "Match the position and orientation of the objects in the reference photo." },
    { num: 6, code: "S06", name: "Pencils by Card", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H07_pencils_by_card.jpg", desc: "Arrange the pencils in the color order shown on the card." },
    { num: 7, code: "S07", name: "Shelf Book Insert", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H11_shelf_book_insert.jpg", desc: "Slide the book upright into a narrow shelf opening." },
    { num: 8, code: "S08", name: "Detour Board Push", arm: "single", domain: "Detour & Occlusion", layouts: 7, img: "assets/studio/task__H15_detour_board_push.jpg", desc: "Push the object around the barriers on the board." },
    { num: 9, code: "S09", name: "Unstack & Uncover", arm: "single", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__H17_unstack_uncover.jpg", desc: "Remove the cup and lid to uncover the apple, then move it to the marked mat." },
    { num: 10, code: "S10", name: "Breadbox Storage", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H21_breadbox_store.jpg", desc: "Lift the lid, put the apple inside the breadbox and close it." },
    { num: 11, code: "S11", name: "Cutlery Alignment", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H22_cutlery_align.jpg", desc: "Place the utensils on either side of the plate and align them with the placemat." },
    { num: 12, code: "S12", name: "Graduated Dish Stack", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H23_graduated_dish_stack.jpg", desc: "Stack the dishes by size, keeping them centered and upright." },
    { num: 13, code: "S13", name: "Trash Bin Disposal", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H26_trash_bin_dispose.jpg", desc: "Open the swing lid and put the discarded item in the bin." },
    { num: 14, code: "S14", name: "Multi-Drawer Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H27_multi_drawer_sort.jpg", desc: "Sort the items by category into separate drawers." },
    { num: 15, code: "S15", name: "Toolbox Unlatch", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H28_toolbox_unlatch_open.jpg", desc: "Release the latches in order and open the toolbox lid." },
    { num: 16, code: "D01", name: "Notebook from Stack", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D2_notebook_from_stack.jpg", desc: "Hold the stack steady while sliding the bottom notebook out." },
    { num: 17, code: "D02", name: "Spring Drawer Hold", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D3_spring_drawer.jpg", desc: "Hold the spring-loaded drawer open while placing an item inside." },
    { num: 18, code: "D03", name: "Double-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D23_double_door_cabinet.jpg", desc: "Open both doors, put the apple in the cabinet and close the doors." },
    { num: 19, code: "D04", name: "Sliding-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D24_sliding_door_cabinet.jpg", desc: "Slide the cabinet door aside and retrieve the target object." },
    { num: 20, code: "D05", name: "Bimanual Tray Carry", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D25_bimanual_tray_carry.jpg", desc: "Keep the loaded serving tray level while lifting it over the divider." },
    { num: 21, code: "D06", name: "Sleeve Slide Extract", arm: "dual", domain: "Compliant & Force Control", layouts: 13, img: "assets/studio/task__D26_bimanual_sleeve_slide.jpg", desc: "Hold the outer sleeve steady and slide the contents out." },
    { num: 22, code: "D07", name: "Carton Unpack", arm: "dual", domain: "Bimanual Transport", layouts: 7, img: "assets/studio/task__D27_bimanual_carton_unpack.jpg", desc: "Hold the carton flaps back while removing the item inside." },
    { num: 23, code: "D08", name: "Bimanual Handover", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D28_bimanual_handover.jpg", desc: "Pass the marker from the left gripper to the right and place it on the dish." },
    { num: 24, code: "D09", name: "Coaster Swap", arm: "dual", domain: "Detour & Occlusion", layouts: 21, img: "assets/studio/task__D29_bimanual_swap_coasters.jpg", desc: "Exchange the mug and pitcher between coasters without letting them touch." },
    { num: 25, code: "D10", name: "Laptop Stabilize Open", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D30_laptop_stabilize_open.jpg", desc: "Keep the laptop base still while lifting the screen." },
    { num: 26, code: "D11", name: "Drawer Kit Packing", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D31_drawer_kit_bimanual.jpg", desc: "Hold the drawer steady and pack the kit inside." },
    { num: 27, code: "D12", name: "Pitcher Pour", arm: "dual", domain: "Bimanual Transport", layouts: 10, img: "assets/studio/task__D32_bimanual_pitcher_pour.jpg", desc: "Steady the cup with one arm and pour from the pitcher with the other." },
    { num: 28, code: "D13", name: "Sweep into Dustpan", arm: "dual", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__D33_bimanual_sweep_dustpan.jpg", desc: "Hold the dustpan flat against the table and sweep the debris into it." },
    { num: 29, code: "D14", name: "Dual-Bin Sorting", arm: "dual", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__D34_bimanual_dual_sort.jpg", desc: "Use both arms to sort the items into the left and right bins by category." },
    { num: 30, code: "D15", name: "Long-Bar Reorient", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D35_bimanual_bar_reorient.jpg", desc: "Grasp both ends of the bar and turn it to the target orientation." }
  ]
};
