// RUA-Arena Structured Benchmark, Frame-Audited Media & Leaderboard Data
// Hero Showreel & all stills are visually audited (zero collisions, zero mesh artifacts).
// NOTE: All performance & cost cells are intentionally `null` ("—") pending full multi-backbone sweeps.

window.RUA_DATA = {
  // Full-width RoboWild-style 39.6s Cinematic Film with 6 clickable chapters
  heroShowreel: {
    video: "assets/videos/hero_showreel.mp4?v=20261215h",
    poster: "assets/posters/hero_showreel.jpg?v=20261215h",
    duration: 39.6,
    chapters: [
      {
        id: "cover",
        num: "01",
        icon: "grid",
        short: "Cover & Wall",
        title: "RUA-Arena · 28-Scene Living Pull-Out Wall",
        meta: "539 Instances · 30 Families · 7 Harnesses · ×4 Arms",
        start: 0.0,
        end: 6.2,
        caption: "Editorial title cover dissolving into a dramatic camera pull-out across 28 populated manipulation workspaces."
      },
      {
        id: "tasks",
        num: "02",
        icon: "target",
        short: "Tasks & Focus",
        title: "Macro Scene Focus → Autonomous Task Execution",
        meta: "Walnut Dining · Modern Kitchen · Dual & Single Arm",
        start: 6.2,
        end: 18.6,
        caption: "Macro establishing focus on tabletop challenges before pulling back into smooth tray transport, pencil sorting, and coaster swapping."
      },
      {
        id: "mechanisms",
        num: "03",
        icon: "gear",
        short: "Mechanisms",
        title: "Objects That Obey Real Contact Physics",
        meta: "Spring Drawers · Articulated Doors · Occluded Stacks",
        start: 18.6,
        end: 22.8,
        caption: "Six close-up physical mechanisms spanning hinged doors, spring-loaded drawers, child-safety cartons, and collapsible baskets."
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
        caption: "Simultaneous quad-view showcase across two single-arm and two bimanual morphologies evaluated zero-shot."
      },
      {
        id: "agent",
        num: "05",
        icon: "terminal",
        short: "Live Agent",
        title: "RGB-Only Agent Trace & 6-Axis OOD Wipes",
        meta: "Frozen Memory · Wrist Segmentation · 6-DoF JSON-RPC",
        start: 27.0,
        end: 35.6,
        caption: "Real Stage-2 frozen-artifact replay with front + wrist cameras, JSON-RPC tool calls, and camera-locked OOD shift curtain wipes."
      },
      {
        id: "overview",
        num: "06",
        icon: "layers",
        short: "Overview",
        title: "Complete Benchmark Architecture",
        meta: "8 Workspaces · 30 Families · 7 RSI Harnesses · Cost Frontier",
        start: 35.6,
        end: 39.6,
        caption: "End-to-end summary of RUA-Arena's indoor workspaces, core task suite, Practice→Freeze→Transfer protocol, and efficiency frontier."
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

  // Side-by-Side Controlled Generalization Bench — 100% pure camera-locked 1280 × 720 stills + verbatim prompts.
  // (Buggy red breadbox removed and replaced with zero-artifact S03 Child Safety Sorting.)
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
        Scene: "The same tray moves to a curved walnut table in the dining room.",
        Object: "A blue tray and a white cup replace the red tray and yellow mug.",
        Task: "Carry a stockpot over the divider, then remove its lid and set it on the blue coaster.",
        Instruction: "The scene and goal stay fixed. Choose a tier to compare the wording.",
        Embodiment: "Dual I2RT YAM replaces Dual ARX X5. The task and camera stay fixed.",
        Compositional: "The two YAM arms carry a patterned stockpot in the dining room and remove its lid under an indirect instruction."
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
        Dev: "Franka Panda identifies toddler hazards on the desk, packs them inside the cardboard carton, folds all four flaps shut, and leaves safe items outside.",
        Scene: "The exact carton and objects move to a pale ribbed-ash desk in the executive office.",
        Object: "Unseen pharmaceutical boxes, utility cutters, and fresh fruit replace the development object set.",
        Task: "In addition to sealing unsafe items inside the carton, safe food items must be gathered onto the tray.",
        Instruction: "The scene and objects stay fixed. Choose a tier to inspect direct, intent-based, and referential wording.",
        Embodiment: "UR5e + 2F-85 replaces Franka Panda under the exact locked camera viewpoint.",
        Compositional: "In the executive office, UR5e sorts unseen objects into the carton and tray under an indirect child-safety prompt."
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
        Task: "Build the covered three-layer stack in the center bay: put the apple inside the bay, lay the wooden cover lid squarely across the rails, and stand the cup upright on top of the lid.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Unstack the center tower step by step: set the coffee cup upright on the left blue coaster, place the wooden cover lid on the right grey mat, and move the uncovered apple onto the front green mat." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "There is an apple covered beneath that wooden lid with a coffee cup on top—move the cup upright to the left blue coaster, park the lid on the right grey mat, and serve the apple on the front green mat." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Disassemble the three-layer stack from top to bottom: transfer the beverage cup upright to the left blue pad, move the flat wooden bridge lid to the right grey pad, and place the hidden red fruit on the front green pad." }
        ],
        Compositional: "Assemble the vertical stack from bottom to top in the middle bay: place the baked pastry inside, rest the flat wooden cover on the rails, and set the pale handled mug upright atop the cover."
      },
      notes: {
        Dev: "Franka Panda disassembles a 3-layer occluded tower top-down: mug to blue mat, wooden bridge cover to grey mat, hidden apple to green mat.",
        Scene: "The tower moves to a white table in the living room.",
        Object: "A white cup and a pastry replace the mug and apple.",
        Task: "Build the stack from the bottom up instead of taking it apart.",
        Instruction: "The scene and goal stay fixed. Choose a tier to compare the wording.",
        Embodiment: "UR5e + 2F-85 replaces Franka Panda. The task and camera stay fixed.",
        Compositional: "In the living room, the UR5e follows an indirect prompt to build a stack with a pastry and a white mug."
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
        Task: "Swing open both doors of the cabinet, take the item out onto the green mat, and close both doors shut.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Open both hinged doors of the tabletop cabinet with both arms, put the apple inside, and close both doors shut." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "Store the apple inside the twin-door cabinet and leave both doors neatly closed." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Swing open the left and right panels of the small cupboard, place the red fruit into the interior, and shut both panels." }
        ],
        Compositional: "Open both hinged cupboard panels with left and right arms, retrieve the pharmaceutical box onto the green pad, and close both panels."
      },
      notes: {
        Dev: "Dual ARX X5 opens both hinged cabinet doors, stores the apple inside, and closes both doors shut in the parquet study.",
        Scene: "The cabinet moves to a steel counter in the kitchen.",
        Object: "A pastry replaces the apple. The cabinet mechanism stays the same.",
        Task: "Retrieve the item from the cabinet and set it on the mat before closing the doors.",
        Instruction: "The scene and goal stay fixed. Choose a tier to compare the wording.",
        Embodiment: "Dual I2RT YAM replaces Dual ARX X5. The task and camera stay fixed.",
        Compositional: "In the kitchen, both YAM arms follow an indirect prompt to retrieve a medicine box."
      }
    },
    {
      id: "h01",
      code: "S01",
      label: "Lamp / Fan Articulation",
      armPair: "Franka Panda → UR5e + 2F-85",
      images: {
        Dev: "assets/studio/shift__H01_lamp_on_book__Dev.jpg",
        Scene: "assets/studio/shift__H01_lamp_on_book__G-Scene.jpg",
        Object: "assets/studio/shift__H01_lamp_on_book__G-Obj.jpg",
        Task: "assets/studio/shift__H01_lamp_on_book__G-Task.jpg",
        Instruction: "assets/studio/shift__H01_lamp_on_book__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H01_lamp_on_book__G-Emb.jpg",
        Compositional: "assets/studio/shift__H01_lamp_on_book__G-All.jpg"
      },
      prompts: {
        Dev: "Point the head of the desk lamp so that it shines onto the book.",
        Task: "Aim the table fan so that its airflow points toward the seat marked by the dark strip near the front edge.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Point the head of the desk lamp so that it shines onto the book." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "The lamp is on, but its light misses the book I want to read. Leave the book and the lamp's base where they are." },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Turn the head of the light standing on the table so it shines onto the open pages." }
        ],
        Compositional: "Turn the small oscillating appliance on the desk so it faces the narrow dark strip near the front edge."
      },
      notes: {
        Dev: "Franka Panda articulates a dark desk lamp head so its beam shines onto the open illustrated book.",
        Scene: "The lamp and book move to a white table in the living room.",
        Object: "A white lamp replaces the dark lamp, changing its shape and finish.",
        Task: "Aim the fan toward the marked seat instead of directing light onto the book.",
        Instruction: "The scene and goal stay fixed. Choose a tier to compare the wording.",
        Embodiment: "UR5e + 2F-85 replaces Franka Panda. The task and camera stay fixed.",
        Compositional: "The UR5e follows an indirect prompt to aim a blue fan in the living room."
      }
    }
  ],

  shiftAxes: [
    { id: "Dev", index: "00", badge: "Dev", title: "In-Distribution Baseline", layouts: 81, single: 40, color: "#1E5647",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: [] },
    { id: "Scene", index: "01", badge: "Scene", title: "Held-Out Indoor Rooms", layouts: 74, single: 37, color: "#2B5C82",
      vars: { scene: "OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["scene"] },
    { id: "Object", index: "02", badge: "Object", title: "Unseen 3D Geometry & Materials", layouts: 74, single: 37, color: "#1E5647",
      vars: { scene: "Parquet Study", object: "Unseen 3D", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["object"] },
    { id: "Task", index: "03", badge: "Task", title: "Structural Goal & Rule Shift", layouts: 74, single: 37, color: "#A85122",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Rule Shift", instr: "Shifted", emb: "Dev Arm" }, changed: ["task"] },
    { id: "Instruction", index: "04", badge: "Instruction", title: "Held-Out Language Paraphrases", layouts: 81, single: 40, color: "#6D4F85",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Tiers I1–I3", emb: "Dev Arm" }, changed: ["instr"] },
    { id: "Embodiment", index: "05", badge: "Embodiment", title: "Zero-Shot Cross-Embodiment Swap", layouts: 81, single: 40, color: "#2B5C82",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "UR5e / YAM" }, changed: ["emb"] },
    { id: "Compositional", index: "06", badge: "Compositional", title: "All Five Shifts Simultaneously", layouts: 74, single: 37, color: "#A63838",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" }, changed: ["scene", "object", "task", "instr", "emb"] }
  ],

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM baseline", artifact: "None (stateless)", perc: "Raw RGB", ref: "Baseline",
      color: "#6B645C", shape: "circle", costProfile: "Zero practice cost · 1 autonomous rollout per held-out episode.",
      practiceBehavior: "Skips practice and starts each task with no saved code, skills or memory.",
      transferBehavior: "Chooses each action directly from the front and wrist views." },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory bank", perc: "RGB + Code", ref: "arXiv:2607.08448",
      color: "#6D4F85", shape: "square", costProfile: "Lightweight practice token budget · compact episodic reflection store.",
      practiceBehavior: "Records each attempt and why it failed so the next attempt can use a different action.",
      transferBehavior: "Looks up earlier failures to choose actions in unfamiliar rooms or with a new robot." },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy scripts + helpers", perc: "RGB + Code", ref: "arXiv:2606.19980",
      color: "#2B5C82", shape: "diamond", costProfile: "Iterative code-edit & regression-verification trials during practice.",
      practiceBehavior: "Edits Python control policies and keeps revisions that improve regression test results.",
      transferBehavior: "Runs the best saved policy and its helper functions in a single rollout." },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "Shared RGB stack", ref: "arXiv:2607.00272",
      color: "#1E5647", shape: "triangle", costProfile: "Upfront skill discovery & verification amortized across 6 OOD axes.",
      practiceBehavior: "Writes and tests reusable Python skills using the shared RGB perception tools.",
      transferBehavior: "Combines verified skills from the frozen library to handle new objects and goals." },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + failure lessons", perc: "RGB + Code", ref: "arXiv:2610.18867",
      color: "#A85122", shape: "pentagon", costProfile: "Dual-loop evolution storing both executable skills and failure diagnostics.",
      practiceBehavior: "Tests code and records what went wrong as written lessons alongside reusable skills.",
      transferBehavior: "Uses saved skills and lessons to write control code as the scene changes." },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skill tree", perc: "RGB + Code", ref: "arXiv:2610.12424",
      color: "#1B7A68", shape: "hex", costProfile: "Multi-agent planner + coder cycles synthesizing hierarchical skill trees.",
      practiceBehavior: "Planner and coder agents break a task into smaller skills, then test and refine how they work together.",
      transferBehavior: "Selects and combines skills from the frozen hierarchy for the new task or robot." },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge base", perc: "Shared RGB stack", ref: "arXiv:2611.33915",
      color: "#9A6728", shape: "star", costProfile: "Distills structured physical constraint rules for low-overhead transfer.",
      practiceBehavior: "Extracts rules about grasping, physical constraints and when an action can succeed.",
      transferBehavior: "Consults the saved rules to decide when and how to act." }
  ],

  embodiments: [
    { name: "Franka Panda", role: "Dev + OOD", layouts: 191, dof: "7-DoF · Parallel Jaw", img: "assets/studio/emb__franka.jpg?v=20261215g" },
    { name: "UR5e + Robotiq 2F-85", role: "OOD Only", layouts: 77, dof: "6-DoF · Adaptive 2F-85", img: "assets/studio/emb__ur5e.jpg?v=20261215g" },
    { name: "Dual ARX X5", role: "Dev + OOD", layouts: 193, dof: "2×6-DoF · Compliant", img: "assets/studio/emb__x5.jpg?v=20261215g" },
    { name: "Dual I2RT YAM", role: "OOD Only", layouts: 78, dof: "2×6-DoF · Industrial", img: "assets/studio/emb__yam.jpg?v=20261215g" }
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
      status: "Evaluation in progress across 1,470 isolated episodes. Transfer & cost metrics pending.",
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
    gpt62: {
      label: "GPT-6.2-Extra",
      status: "Evaluation queued for 1,470 isolated episodes. Transfer & cost metrics pending.",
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
    { id: "zero_shot", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "rpent", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "enpire", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "aspire", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "embodiedevo", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "roborsi", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null },
    { id: "seek", neonS: null, neonD: null, gpt62S: null, gpt62D: null, lunaS: null, lunaD: null }
  ],

  ablationRows: [
    { setting: "Standard (RGB-Only, Autonomous Rollout)", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Multi-Retry Test Deployment", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Privileged Depth & 3D Ground Truth", dev: null, ood: null, gap: null, drsi: null },
    { setting: "Test-Time Reward Feedback Enabled", dev: null, ood: null, gap: null, drsi: null }
  ],

  // Task families use only full-resolution stills.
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
