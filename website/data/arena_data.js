// RUA-Arena Structured Benchmark, Full-HD Media & Verified Leaderboard Data

window.RUA_DATA = {
  // Full-width 1920x1080 @ 30fps Cinematic Film (41.0s) — Controlled 6-Axis Generalization First!
  heroShowreel: {
    video: "assets/videos/hero_showreel.mp4?v=20261219c",
    poster: "assets/posters/hero_showreel.jpg?v=20261219c",
    duration: 41.0,
    chapters: [
      {
        id: "cover",
        num: "01",
        icon: "grid",
        short: "Cover & Wall",
        title: "RUA-Arena · 25 Living Workspaces",
        meta: "539 Instances · 1,470 Evaluation Episodes · 7 Harnesses · ×4 Arms",
        start: 0.0,
        end: 6.0,
        caption: "The camera pulls back from a live bimanual tray rollout to reveal 25 furnished manipulation workspaces."
      },
      {
        id: "generalization",
        num: "02",
        icon: "sparkles",
        short: "6-Axis Shifts",
        title: "Controlled 6-Axis Generalization · Live Matrix & Wipe",
        meta: "Scene · Object · Task Rule · Instruction · Embodiment · Multi-Axis",
        start: 6.0,
        end: 17.6,
        caption: "All six camera-locked worlds run live in sync, followed by a Dev-to-5-in-1 wipe with active shift diff and multi-task instruction tiers."
      },
      {
        id: "tasks",
        num: "03",
        icon: "target",
        short: "Tasks & Scenes",
        title: "Contact-Rich Manipulation & Real Physics Mechanisms",
        meta: "30 Task Families · 8 Indoor Rooms · Live 2×2 & 3×2 Rollouts",
        start: 17.6,
        end: 25.6,
        caption: "Four flagship indoor setups and six interactive physical mechanisms execute live under real rigid-body contact dynamics."
      },
      {
        id: "robots",
        num: "04",
        icon: "robot_arm",
        short: "Four Robots",
        title: "Four Robots, One Frozen Harness",
        meta: "Franka Panda · UR5e + 2F-85 · Dual ARX X5 · Dual I2RT YAM",
        start: 25.6,
        end: 29.8,
        caption: "Two single-arm and two bimanual embodiments execute simultaneously in real time under the same SHA-256 frozen harness."
      },
      {
        id: "agent",
        num: "05",
        icon: "terminal",
        short: "Live Agent",
        title: "Closed-Loop Autonomous Rollout & Live Dual Wrists",
        meta: "Frozen Skill · Synchronized Front & Wrist RGB · 6-DoF JSON-RPC",
        start: 29.8,
        end: 36.6,
        caption: "Full zero-spin bimanual tray transfer with live left and right wrist RGB streams, JSON-RPC tool calls, and offline verification."
      },
      {
        id: "overview",
        num: "06",
        icon: "layers",
        short: "Overview",
        title: "Complete Benchmark Architecture & 7-Harness Frontier",
        meta: "8 Rooms · 539 Instances · 1,470 Episodes · Full 7-Harness Astra Results",
        start: 36.6,
        end: 41.0,
        caption: "Overview of the eight rooms, curated tasks, Practice → Freeze → Transfer pipeline, and complete 7-harness GPT-6.3 Astra frontier."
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
      id: "d23",
      code: "D03",
      label: "Double-Door Cabinet",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      images: {
        Dev: "assets/studio/shift__D23_double_door_cabinet__Dev.jpg",
        Scene: "assets/studio/shift__D23_double_door_cabinet__G-Scene.jpg",
        Object: "assets/studio/shift__D23_double_door_cabinet__G-Obj.jpg",
        Task: "assets/studio/shift__D23_double_door_cabinet__G-Task.jpg",
        Instruction: "assets/studio/shift__D23_double_door_cabinet__G-Instr.jpg",
        Embodiment: "assets/studio/shift__D23_double_door_cabinet__G-Emb.jpg",
        Compositional: "assets/studio/shift__D23_double_door_cabinet__G-All.jpg"
      },
      prompts: {
        Dev: "Open both hinged doors of the tabletop cabinet with both arms, put the apple inside, and close both doors shut.",
        Task: "Swing open both doors of the cabinet, take the medicine box out onto the green mat, and close both doors shut.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Open both hinged doors of the tabletop cabinet with both arms, put the apple inside, and close both doors shut." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "Store the apple inside the twin-door cabinet and leave both doors neatly closed." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Swing open the left and right panels of the small cupboard, place the red fruit into the interior, and shut both panels." }
        ],
        Compositional: "Open both hinged cupboard panels with left and right arms, retrieve the pharmaceutical box onto the green pad, and close both panels."
      },
      notes: {
        Dev: "Parquet study baseline (locked camera): Dual ARX X5 opens both hinged doors, stores the apple inside, and closes both panels.",
        Scene: "The exact twin-door cabinet moves onto a brushed-steel modern kitchen counter under identical camera framing.",
        Object: "An unseen avocado replaces the apple while the cabinet geometry and twin-door mechanics stay fixed.",
        Task: "The physical goal reverses: instead of storing an item, both arms open the cabinet to retrieve a medicine box onto the green mat.",
        Instruction: "The locked RGB scene stays unchanged while phrasing shifts across Direct (I1), Intent (I2), and Indirect (I3) tiers.",
        Embodiment: "Dual I2RT YAM replaces Dual ARX X5 under the exact locked camera viewpoint.",
        Compositional: "In the modern kitchen, Dual I2RT YAM retrieves an unseen box onto the mat under an indirect referential instruction."
      }
    },
    {
      id: "h17",
      code: "S09",
      label: "Unstack & Uncover",
      armPair: "Franka Panda → UR5e + 2F-85",
      images: {
        Dev: "assets/studio/shift__H17_unstack_uncover__Dev.jpg",
        Scene: "assets/studio/shift__H17_unstack_uncover__G-Scene.jpg",
        Object: "assets/studio/shift__H17_unstack_uncover__G-Obj.jpg",
        Task: "assets/studio/shift__H17_unstack_uncover__G-Task.jpg",
        Instruction: "assets/studio/shift__H17_unstack_uncover__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H17_unstack_uncover__G-Emb.jpg",
        Compositional: "assets/studio/shift__H17_unstack_uncover__G-All.jpg"
      },
      prompts: {
        Dev: "Unstack the center tower step by step: set the coffee cup upright on the left blue coaster, place the wooden cover lid on the right grey mat, and move the uncovered apple onto the front green mat.",
        Task: "Build the covered three-layer stack in the center bay: put the item inside the bay, lay the wooden cover lid squarely across the rails, and stand the mug upright on top of the lid.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Unstack the center tower step by step: set the coffee cup upright on the left blue coaster, place the wooden cover lid on the right grey mat, and move the uncovered apple onto the front green mat." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "There is an apple covered beneath that wooden lid with a coffee cup on top—move the cup upright to the left blue coaster, park the lid on the right grey mat, and serve the apple on the front green mat." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Clear the stacked drinkware and cover off the center rails so the hidden fruit can be placed on the front green pad while the vessel and lid rest on their coasters." }
        ],
        Compositional: "Build the covered three-layer stack in the center bay: put the muffin inside the bay, lay the wooden cover lid squarely across the rails, and stand the cream mug upright on top of the lid."
      },
      notes: {
        Dev: "Parquet study baseline (locked camera): Franka Panda disassembles the three-layer occluded tower in strict dependency order.",
        Scene: "The exact three-layer stack relocates to a bright matte-white desk in the sunlit living room under the exact locked viewpoint.",
        Object: "A white ceramic mug and baked muffin replace the yellow enamel cup and apple under matched occlusion geometry.",
        Task: "The dependency rule reverses from unstacking to assembling the three-layer covered tower inside the center rails.",
        Instruction: "The locked RGB scene stays unchanged while phrasing varies across Direct (I1), Intent (I2), and Indirect (I3) tiers.",
        Embodiment: "UR5e + Robotiq 2F-85 replaces Franka Panda under the exact locked camera angle.",
        Compositional: "In the sunlit living room, UR5e + 2F-85 builds the three-layer covered tower with unseen objects under a shifted rule."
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

  // VERIFIED SERVER MEASUREMENTS (robodojo-pro5k v5.9 / v5.9.3) — ZERO FABRICATED NUMBERS
  leaderboard: {
    gpt63: {
      label: "GPT-6.3 Astra",
      provider: "openai",
      org: "OpenAI",
      pill: "30/30 · 1,470 eps",
      status: "Complete 30-task sweep across all 7 official harnesses (1,470/1,470 episodes). EmbodiedEvo leads untimed OOD SR (68.9%), RPent leads every time-aware metric (AT-SR 47.7, Time-SPL 56.9), and heavy-reflection RoboRSI drops to #7 under wall-clock scoring (AT-SR 8.8).",
      rows: [
        { id: "embodiedevo", dev: 76.7, scene: 83.3, object: 63.3, task: 56.7, instr: 76.7, emb: 73.3, comp: 60.0, ood: 68.9, score: 76.6, gap: 7.8, drsi: 55.6,
          allSr: 70.0, avgWall: 255.5, passWall: 230.4, oodWall: 258.4, secPerStep: 9.4, sr180: 17.6, sr240: 45.7, sr300: 60.0, sr450: 69.0, at300: 18.6, at600: 43.1, timeSpl: 49.3, tts: 365 },
        { id: "rpent", dev: 73.3, scene: 80.0, object: 66.7, task: 60.0, instr: 66.7, emb: 70.0, comp: 60.0, ood: 67.2, score: 73.3, gap: 6.1, drsi: 53.9,
          allSr: 68.1, avgWall: 192.7, passWall: 179.6, oodWall: 196.1, secPerStep: 7.5, sr180: 37.6, sr240: 60.0, sr300: 67.1, sr450: 67.6, at300: 27.8, at600: 47.7, timeSpl: 56.9, tts: 283 },
        { id: "enpire", dev: 63.3, scene: 63.3, object: 50.0, task: 53.3, instr: 70.0, emb: 63.3, comp: 40.0, ood: 56.7, score: 62.3, gap: 6.7, drsi: 43.3,
          allSr: 57.6, avgWall: 223.7, passWall: 217.6, oodWall: 223.6, secPerStep: 8.8, sr180: 15.7, sr240: 37.6, sr300: 53.8, sr450: 57.6, at300: 16.3, at600: 36.7, timeSpl: 40.7, tts: 388 },
        { id: "roborsi", dev: 63.3, scene: 63.3, object: 43.3, task: 40.0, instr: 60.0, emb: 56.7, comp: 36.7, ood: 50.0, score: 57.4, gap: 13.3, drsi: 36.7,
          allSr: 51.9, avgWall: 609.9, passWall: 541.8, oodWall: 613.4, secPerStep: 23.8, sr180: 0.0, sr240: 0.0, sr300: 1.9, sr450: 16.7, at300: 0.1, at600: 8.8, timeSpl: 16.8, tts: 1175 },
        { id: "aspire", dev: 40.0, scene: 43.3, object: 33.3, task: 40.0, instr: 46.7, emb: 33.3, comp: 26.7, ood: 37.2, score: 44.3, gap: 2.8, drsi: 23.9,
          allSr: 37.6, avgWall: 278.5, passWall: 249.4, oodWall: 283.4, secPerStep: 8.8, sr180: 5.7, sr240: 18.1, sr300: 30.0, sr450: 36.2, at300: 7.8, at600: 22.0, timeSpl: 23.5, tts: 740 },
        { id: "seek", dev: 33.3, scene: 20.0, object: 16.7, task: 23.3, instr: 36.7, emb: 16.7, comp: 10.0, ood: 20.6, score: 29.9, gap: 12.8, drsi: 7.2,
          allSr: 22.4, avgWall: 137.5, passWall: 126.2, oodWall: 144.4, secPerStep: 4.1, sr180: 19.5, sr240: 21.0, sr300: 21.4, sr450: 22.4, at300: 13.2, at600: 17.7, timeSpl: 20.5, tts: 614 },
        { id: "zero_shot", dev: 13.3, scene: 13.3, object: 13.3, task: 20.0, instr: 6.7, emb: 10.0, comp: 16.7, ood: 13.3, score: 21.3, gap: 0.0, drsi: 0.0,
          allSr: 13.3, avgWall: 148.3, passWall: 111.2, oodWall: 145.1, secPerStep: 4.9, sr180: 12.9, sr240: 13.3, sr300: 13.3, sr450: 13.3, at300: 8.4, at600: 10.9, timeSpl: 13.0, tts: 1112 }
      ]
    },
    neon: {
      label: "Gemini 4 Neon",
      provider: "google",
      org: "Google",
      pill: "9/30 Cohort · 7/7",
      isPilot: true,
      status: "Completed 9-task cohort across all 7 harnesses (S01, S02, S07, S08, D02, D03, D04, D05, D06 — 63 eps/harness = 441 eps). Remaining 21 task families are running.",
      rows: [
        { id: "embodiedevo", dev: 55.6, scene: 33.3, object: 33.3, task: 77.8, instr: 55.6, emb: 55.6, comp: 55.6, ood: 51.9, score: 63.9, gap: 3.7, drsi: 29.6,
          allSr: 52.4, avgWall: 446.0, passWall: 363.2, oodWall: 454.1, secPerStep: 16.9, sr180: 15.9, sr240: 22.2, sr300: 28.6, sr450: 44.4, at300: 11.4, at600: 25.4, timeSpl: 31.9, tts: 851 },
        { id: "roborsi", dev: 66.7, scene: 55.6, object: 55.6, task: 44.4, instr: 55.6, emb: 55.6, comp: 44.4, ood: 51.9, score: 62.5, gap: 14.8, drsi: 29.6,
          allSr: 54.0, avgWall: 574.1, passWall: 517.8, oodWall: 576.9, secPerStep: 22.0, sr180: 0.0, sr240: 0.0, sr300: 1.6, sr450: 17.5, at300: 0.1, at600: 12.4, timeSpl: 18.5, tts: 1064 },
        { id: "enpire", dev: 55.6, scene: 55.6, object: 55.6, task: 44.4, instr: 66.7, emb: 66.7, comp: 11.1, ood: 50.0, score: 61.5, gap: 5.6, drsi: 27.8,
          allSr: 50.8, avgWall: 435.5, passWall: 389.5, oodWall: 441.2, secPerStep: 16.8, sr180: 7.9, sr240: 17.5, sr300: 22.2, sr450: 39.7, at300: 7.8, at600: 21.0, timeSpl: 26.8, tts: 857 },
        { id: "rpent", dev: 44.4, scene: 55.6, object: 55.6, task: 22.2, instr: 77.8, emb: 55.6, comp: 22.2, ood: 48.1, score: 57.9, gap: -3.7, drsi: 25.9,
          allSr: 47.6, avgWall: 453.4, passWall: 396.3, oodWall: 454.8, secPerStep: 16.5, sr180: 1.6, sr240: 6.3, sr300: 15.9, sr450: 36.5, at300: 3.1, at600: 18.2, timeSpl: 23.2, tts: 952 },
        { id: "zero_shot", dev: 22.2, scene: 33.3, object: 11.1, task: 33.3, instr: 11.1, emb: 33.3, comp: 11.1, ood: 22.2, score: 35.0, gap: 0.0, drsi: 0.0,
          allSr: 22.2, avgWall: 634.1, passWall: 407.7, oodWall: 639.0, secPerStep: 21.9, sr180: 1.6, sr240: 1.6, sr300: 11.1, sr450: 17.5, at300: 2.5, at600: 8.3, timeSpl: 8.8, tts: 2853 },
        { id: "aspire", dev: 11.1, scene: 11.1, object: 22.2, task: 11.1, instr: 33.3, emb: 11.1, comp: 0.0, ood: 14.8, score: 23.4, gap: -3.7, drsi: -7.4,
          allSr: 14.3, avgWall: 484.9, passWall: 325.1, oodWall: 487.8, secPerStep: 15.6, sr180: 6.3, sr240: 6.3, sr300: 7.9, sr450: 11.1, at300: 3.8, at600: 7.1, timeSpl: 8.6, tts: 3395 },
        { id: "seek", dev: 33.3, scene: 0.0, object: 0.0, task: 11.1, instr: 33.3, emb: 11.1, comp: 0.0, ood: 9.3, score: 20.7, gap: 24.1, drsi: -13.0,
          allSr: 12.7, avgWall: 644.2, passWall: 500.6, oodWall: 659.7, secPerStep: 18.8, sr180: 0.0, sr240: 1.6, sr300: 4.8, sr450: 7.9, at300: 0.7, at600: 2.9, timeSpl: 4.5, tts: 5073 }
      ]
    },
    luna: {
      label: "GPT-6-Luna",
      provider: "openai",
      org: "OpenAI",
      pill: "30/30 · 1,470 eps",
      status: "Complete 30-task sweep across all 7 harnesses (1,470/1,470 episodes). Exposes a clear backbone capacity threshold where all harnesses stall at or below 2.2% OOD SR.",
      rows: [
        { id: "embodiedevo", dev: 3.3, scene: 3.3, object: 0.0, task: 3.3, instr: 0.0, emb: 3.3, comp: 3.3, ood: 2.2, score: 7.3, gap: 1.1, drsi: 0.6,
          allSr: 2.4, avgWall: 427.1, passWall: 406.8, oodWall: 440.5, secPerStep: 14.8, sr180: 0.0, sr240: 0.0, sr300: 0.0, sr450: 1.9, at300: 0.0, at600: 0.8, timeSpl: 0.9, tts: 17936 },
        { id: "zero_shot", dev: 0.0, scene: 0.0, object: 0.0, task: 3.3, instr: 0.0, emb: 6.7, comp: 0.0, ood: 1.7, score: 3.5, gap: -1.7, drsi: 0.0,
          allSr: 1.4, avgWall: 264.4, passWall: 170.1, oodWall: 259.0, secPerStep: 7.9, sr180: 1.0, sr240: 1.0, sr300: 1.4, sr450: 1.4, at300: 0.6, at600: 1.0, timeSpl: 1.2, tts: 18505 },
        { id: "rpent", dev: 3.3, scene: 0.0, object: 0.0, task: 3.3, instr: 0.0, emb: 0.0, comp: 0.0, ood: 0.6, score: 1.7, gap: 2.7, drsi: -1.1,
          allSr: 1.0, avgWall: 341.0, passWall: 137.9, oodWall: 346.5, secPerStep: 22.7, sr180: 1.0, sr240: 1.0, sr300: 1.0, sr450: 1.0, at300: 0.5, at600: 0.7, timeSpl: 0.8, tts: 35800 },
        { id: "enpire", dev: 0.0, scene: 0.0, object: 0.0, task: 0.0, instr: 3.3, emb: 0.0, comp: 0.0, ood: 0.6, score: 2.4, gap: -0.6, drsi: -1.1,
          allSr: 0.5, avgWall: 158.7, passWall: 250.7, oodWall: 159.6, secPerStep: 16.2, sr180: 0.0, sr240: 0.0, sr300: 0.5, sr450: 0.5, at300: 0.1, at600: 0.3, timeSpl: 0.3, tts: 33337 },
        { id: "aspire", dev: 6.7, scene: 0.0, object: 0.0, task: 0.0, instr: 0.0, emb: 0.0, comp: 0.0, ood: 0.0, score: 2.3, gap: 6.7, drsi: -1.7,
          allSr: 1.0, avgWall: 325.9, passWall: 526.9, oodWall: 320.0, secPerStep: 15.4, sr180: 0.0, sr240: 0.0, sr300: 0.0, sr450: 0.0, at300: 0.0, at600: 0.1, timeSpl: 0.3, tts: 34218 },
        { id: "roborsi", dev: 0.0, scene: 0.0, object: 0.0, task: 0.0, instr: 0.0, emb: 0.0, comp: 0.0, ood: 0.0, score: 1.4, gap: 0.0, drsi: -1.7,
          allSr: 0.0, avgWall: 914.0, passWall: null, oodWall: 915.6, secPerStep: 44.3, sr180: 0.0, sr240: 0.0, sr300: 0.0, sr450: 0.0, at300: 0.0, at600: 0.0, timeSpl: 0.0, tts: null },
        { id: "seek", dev: 0.0, scene: 0.0, object: 0.0, task: 0.0, instr: 0.0, emb: 0.0, comp: 0.0, ood: 0.0, score: 0.0, gap: 0.0, drsi: -1.7,
          allSr: 0.0, avgWall: 683.2, passWall: null, oodWall: 676.0, secPerStep: 23.3, sr180: 0.0, sr240: 0.0, sr300: 0.0, sr450: 0.0, at300: 0.0, at600: 0.0, timeSpl: 0.0, tts: null }
      ]
    }
  },

  // Verified cumulative anytime success curves SR@t (60s-600s) across ALL 7 harnesses on GPT-6.3 Astra (30 tasks, 210 eps each)
  timeCurves: {
    times: [60, 120, 180, 240, 300, 360, 420, 480, 540, 600],
    series: [
      { id: "rpent", label: "RPent", dashed: false, vals: [0.0, 7.1, 37.6, 60.0, 67.1, 67.1, 67.6, 67.6, 68.1, 68.1] },
      { id: "embodiedevo", label: "EmbodiedEvo", dashed: false, vals: [0.0, 0.5, 17.6, 45.7, 60.0, 65.7, 67.6, 69.5, 70.0, 70.0] },
      { id: "enpire", label: "ENPIRE", dashed: false, vals: [0.0, 0.5, 15.7, 37.6, 53.8, 56.2, 57.6, 57.6, 57.6, 57.6] },
      { id: "aspire", label: "ASPIRE", dashed: false, vals: [0.0, 0.0, 5.7, 18.1, 30.0, 35.2, 36.2, 37.1, 37.6, 37.6] },
      { id: "seek", label: "SEEK", dashed: false, vals: [2.9, 12.9, 19.5, 21.0, 21.4, 21.9, 22.4, 22.4, 22.4, 22.4] },
      { id: "zero_shot", label: "Zero-Shot", dashed: false, vals: [1.0, 8.1, 12.9, 13.3, 13.3, 13.3, 13.3, 13.3, 13.3, 13.3] },
      { id: "roborsi", label: "RoboRSI", dashed: true, vals: [0.0, 0.0, 0.0, 0.0, 1.9, 12.4, 14.8, 17.6, 22.4, 32.4] }
    ]
  },

  armSplitRows: [
    { id: "zero_shot", gpt63S: 18.9, gpt63D: 7.8, neonS: null, neonD: null, lunaS: 1.1, lunaD: 2.2 },
    { id: "rpent", gpt63S: 65.6, gpt63D: 68.9, neonS: null, neonD: null, lunaS: 1.1, lunaD: 0.0 },
    { id: "enpire", gpt63S: 57.8, gpt63D: 55.6, neonS: null, neonD: null, lunaS: 0.0, lunaD: 1.1 },
    { id: "aspire", gpt63S: 42.2, gpt63D: 32.2, neonS: null, neonD: null, lunaS: 0.0, lunaD: 0.0 },
    { id: "embodiedevo", gpt63S: 58.9, gpt63D: 78.9, neonS: null, neonD: null, lunaS: 2.2, lunaD: 2.2 },
    { id: "roborsi", gpt63S: 37.8, gpt63D: 62.2, neonS: null, neonD: null, lunaS: 0.0, lunaD: 0.0 },
    { id: "seek", gpt63S: 31.1, gpt63D: 10.0, neonS: null, neonD: null, lunaS: 0.0, lunaD: 0.0 }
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
