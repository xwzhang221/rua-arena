// RUA-Arena Structured Benchmark, Frame-Audited Media & Leaderboard Data
// Every Hero video is frame-audited (smooth kinematics, zero collisions, clear task completion).
// Side-by-Side Generalization Bench & 30-Task Explorer use 100% pure camera-locked 1280 × 720 stills.
// NOTE: All performance cells are intentionally `null` ("—") pending full multi-backbone sweeps.

window.RUA_DATA = {
  // 6 Frame-Audited, Smooth, Zero-Collision Rollouts (3 Bimanual + 3 Single-Arm across 4 Rooms & 3 Arms)
  heroReel: [
    {
      id: "d25_tray",
      short: "Tray",
      code: "D05",
      title: "Bimanual Tray Carry",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      video: "assets/videos/d25_tray.mp4",
      poster: "assets/posters/d25_tray.jpg",
      caption: "Both arms lift the loaded tray over the divider and set it level on the green mat."
    },
    {
      id: "d29_swap",
      short: "Swap",
      code: "D09",
      title: "Coaster Swap",
      domain: "Detour & Occlusion",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      video: "assets/videos/d29_swap.mp4",
      poster: "assets/posters/d29_swap.jpg",
      caption: "The arms swap the mug and pitcher between the red and blue coasters."
    },
    {
      id: "d28_hand",
      short: "Handover",
      code: "D08",
      title: "Mid-Air Handover",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      video: "assets/videos/d28_hand.mp4",
      poster: "assets/posters/d28_hand.jpg",
      caption: "One arm passes the marker to the other, which places it on the brass dish."
    },
    {
      id: "h06_photo",
      short: "Photo",
      code: "S05",
      title: "Restore the Reference Photo",
      domain: "Spatial & Photo Align",
      arm: "UR5e + 2F-85",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      video: "assets/videos/h06_photo.mp4",
      poster: "assets/posters/h06_photo.jpg",
      caption: "The robot moves each object back to the position shown in the reference photo."
    },
    {
      id: "h07_pencils",
      short: "Pencils",
      code: "S06",
      title: "Pencils by Card",
      domain: "Semantic Sorting",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Modern Kitchen",
      roomId: "parlor",
      video: "assets/videos/h07_pencils.mp4",
      poster: "assets/posters/h07_pencils.jpg",
      caption: "The robot lines up the pencils in the color order shown on the card."
    },
    {
      id: "h22_cutlery",
      short: "Cutlery",
      code: "S11",
      title: "Cutlery Alignment",
      domain: "Spatial & Photo Align",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Executive Office",
      roomId: "rw_office",
      video: "assets/videos/h22_cutlery.mp4",
      poster: "assets/posters/h22_cutlery.jpg",
      caption: "The robot aligns the utensils on either side of the plate."
    }
  ],

  // One practice room and seven held-out environments.
  rooms: [
    {
      id: "dev_wood",
      name: "Parquet Study",
      role: "Practice Workspace",
      table: "Natural ash-oak desk · walnut shelves",
      img: "assets/studio/room__dev_wood.jpg",
      desc: "Warm light falls across the parquet floor and the shelves behind the practice table."
    },
    {
      id: "dev_living",
      name: "Sunlit Living Room",
      role: "Held-Out OOD Room",
      table: "Matte white table · modern sofa backdrop",
      img: "assets/studio/room__dev_living.jpg",
      desc: "Daylight reflects off a white work surface, with a sofa and television behind it."
    },
    {
      id: "dining",
      name: "Walnut Dining Room",
      role: "Held-Out OOD Room",
      table: "Oval walnut dining table · carved chairs",
      img: "assets/studio/room__dining.jpg",
      desc: "Curved edges and dark wood grain change the outline and reflections of the work surface."
    },
    {
      id: "parlor",
      name: "Modern Kitchen",
      role: "Held-Out OOD Room",
      table: "Brushed steel island · potted greenery",
      img: "assets/studio/room__parlor.jpg",
      desc: "The cabinet fronts and plants appear behind a reflective steel counter."
    },
    {
      id: "rw_office",
      name: "Executive Office",
      role: "Held-Out OOD Room",
      table: "Pale ribbed-ash desk · walnut drawers",
      img: "assets/studio/room__rw_office.jpg",
      desc: "Directional light brings out the grain of the pale desk against dark shelving."
    },
    {
      id: "kitchen",
      name: "Marble Kitchen Island",
      role: "Held-Out OOD Room",
      table: "Round veined marble table · kitchen island",
      img: "assets/studio/room__kitchen.jpg",
      desc: "The round tabletop catches reflections from the open kitchen behind it."
    },
    {
      id: "rw_study",
      name: "Walnut Oval Study",
      role: "Held-Out OOD Room",
      table: "Glossy walnut oval table · marble wall",
      img: "assets/studio/room__rw_study.jpg",
      desc: "The curved wooden work surface sits against a pale, veined marble wall."
    },
    {
      id: "rw_studio",
      name: "Zen Ash Lounge",
      role: "Held-Out OOD Room",
      table: "Wide L-shaped ash desk · woven armchair",
      img: "assets/studio/room__rw_studio.jpg",
      desc: "Daylight reaches both sides of the angled desk beside a woven chair."
    }
  ],

  // 5 Publication Figures — integrated directly into their corresponding sections in exact paper order
  paperFigures: {
    fig1: {
      num: "Fig 1",
      label: "Fig 1 · Practice, Freeze, Transfer",
      src: "assets/figures/fig1_teaser.png?v=20261215c",
      caption: "The tray task shows how a frozen harness faces new objects, settings, instructions, goals and robot arms."
    },
    fig2: {
      num: "Fig 2",
      label: "Fig 2 · Evaluation Protocol",
      src: "assets/figures/fig2_protocol.png?v=20261215c",
      caption: "The evaluator freezes each harness after practice on 81 instances and tests it on 458 held-out instances with the same RGB interface."
    },
    fig3: {
      num: "Fig 3",
      label: "Fig 3 · Controlled Shifts",
      src: "assets/figures/fig3_shifts_gallery.png?v=20261215c",
      caption: "Fixed camera views reveal what changes across three tasks, while the prompts show three ways to express the same goal."
    },
    fig4: {
      num: "Fig 4",
      label: "Fig 4 · Task Diversity & Taxonomy",
      src: "assets/figures/fig4_taxonomy.png?v=20261215c",
      caption: "Six domains span 15 single-arm and 15 bimanual task families, from sorting objects to carrying a loaded tray."
    },
    fig5: {
      num: "Fig 5",
      label: "Fig 5 · Split Balance & 8 Rooms",
      src: "assets/figures/fig5_stats_rooms.png?v=20261215c",
      caption: "The suite pairs 268 single-arm and 271 bimanual instances across one practice room and seven held-out rooms."
    }
  },

  // Side-by-Side Controlled Generalization Bench — 100% pure camera-locked 1280 × 720 stills + verbatim prompts.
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
    },
    {
      id: "h21",
      code: "S10",
      label: "Hinged Breadbox",
      armPair: "Franka Panda → UR5e + 2F-85",
      images: {
        Dev: "assets/studio/shift__H21_breadbox_store__Dev.jpg",
        Scene: "assets/studio/shift__H21_breadbox_store__G-Scene.jpg",
        Object: "assets/studio/shift__H21_breadbox_store__G-Obj.jpg",
        Task: "assets/studio/shift__H21_breadbox_store__G-Task.jpg",
        Instruction: "assets/studio/shift__H21_breadbox_store__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H21_breadbox_store__G-Emb.jpg",
        Compositional: "assets/studio/shift__H21_breadbox_store__G-All.jpg"
      },
      prompts: {
        Dev: "Lift open the hinged bread box lid, stow the apple inside the box, and close the lid back down.",
        Task: "Lift open the hinged bread box lid, take the interior item out onto the left green mat, and close the lid shut.",
        tiers: [
          { id: "I1", label: "Tier 1 · Direct Paraphrase", text: "Lift open the hinged bread box lid, stow the apple inside the box, and close the lid back down." },
          { id: "I2", label: "Tier 2 · Intent / Goal-Oriented", text: "Let's keep the apple fresh—could you tuck it inside the wooden bread box and shut the lid?" },
          { id: "I3", label: "Tier 3 · Indirect / Referential", text: "Open the wooden bread box, put the red fruit inside, and shut the lid." }
        ],
        Compositional: "Without nudging the cup, open the wooden bread box, extract the baked pastry onto the green serving pad on the left, and shut the lid."
      },
      notes: {
        Dev: "Franka Panda lifts the crimson hinged breadbox lid, stows the apple inside, and shuts the lid cleanly.",
        Scene: "The breadbox moves to a steel counter in the kitchen.",
        Object: "A pastry replaces the apple.",
        Task: "Take the item out and place it on the green mat before shutting the lid.",
        Instruction: "The scene and goal stay fixed. Choose a tier to compare the wording.",
        Embodiment: "UR5e + 2F-85 replaces Franka Panda. The task and camera stay fixed.",
        Compositional: "The UR5e follows an indirect prompt to remove a pastry in the kitchen without disturbing the cup."
      }
    }
  ],

  shiftAxes: [
    { id: "Dev", index: "00", badge: "Dev", title: "In-Distribution Baseline", layouts: 81, color: "#1E5647",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: [] },
    { id: "Scene", index: "01", badge: "Scene", title: "Held-Out Indoor Rooms", layouts: 74, color: "#2B5C82",
      vars: { scene: "OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["scene"] },
    { id: "Object", index: "02", badge: "Object", title: "Unseen 3D Geometry & Materials", layouts: 74, color: "#1E5647",
      vars: { scene: "Parquet Study", object: "Unseen 3D", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["object"] },
    { id: "Task", index: "03", badge: "Task", title: "Structural Goal & Rule Shift", layouts: 74, color: "#A85122",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Rule Shift", instr: "Shifted", emb: "Dev Arm" }, changed: ["task"] },
    { id: "Instruction", index: "04", badge: "Instruction", title: "Held-Out Language Paraphrases", layouts: 81, color: "#6D4F85",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Tiers I1–I3", emb: "Dev Arm" }, changed: ["instr"] },
    { id: "Embodiment", index: "05", badge: "Embodiment", title: "Zero-Shot Cross-Embodiment Swap", layouts: 81, color: "#2B5C82",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "UR5e / YAM" }, changed: ["emb"] },
    { id: "Compositional", index: "06", badge: "Compositional", title: "All Five Shifts Simultaneously", layouts: 74, color: "#A63838",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" }, changed: ["scene", "object", "task", "instr", "emb"] }
  ],

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM baseline", artifact: "None (stateless)", perc: "Raw RGB", ref: "Baseline",
      practiceBehavior: "Skips practice and starts each task with no saved code, skills or memory.",
      transferBehavior: "Chooses each action directly from the front and wrist views." },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory bank", perc: "RGB + Code", ref: "arXiv:2607.08448",
      practiceBehavior: "Records each attempt and why it failed so the next attempt can use a different action.",
      transferBehavior: "Looks up earlier failures to choose actions in unfamiliar rooms or with a new robot." },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy scripts + helpers", perc: "RGB + Code", ref: "arXiv:2606.19980",
      practiceBehavior: "Edits Python control policies and keeps revisions that improve regression test results.",
      transferBehavior: "Runs the best saved policy and its helper functions in a single rollout." },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "Shared RGB stack", ref: "arXiv:2607.00272",
      practiceBehavior: "Writes and tests reusable Python skills using the shared RGB perception tools.",
      transferBehavior: "Combines verified skills from the frozen library to handle new objects and goals." },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + failure lessons", perc: "RGB + Code", ref: "arXiv:2610.18867",
      practiceBehavior: "Tests code and records what went wrong as written lessons alongside reusable skills.",
      transferBehavior: "Uses saved skills and lessons to write control code as the scene changes." },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skill tree", perc: "RGB + Code", ref: "arXiv:2610.12424",
      practiceBehavior: "Planner and coder agents break a task into smaller skills, then test and refine how they work together.",
      transferBehavior: "Selects and combines skills from the frozen hierarchy for the new task or robot." },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge base", perc: "Shared RGB stack", ref: "arXiv:2611.33915",
      practiceBehavior: "Extracts rules about grasping, physical constraints and when an action can succeed.",
      transferBehavior: "Consults the saved rules to decide when and how to act." }
  ],

  embodiments: [
    { name: "Franka Panda", role: "Dev + OOD", layouts: 191, dof: "7-DoF · Parallel Jaw", img: "assets/studio/emb__franka.jpg" },
    { name: "UR5e + Robotiq 2F-85", role: "OOD Only", layouts: 77, dof: "6-DoF · Adaptive 2F-85", img: "assets/studio/emb__ur5e.jpg" },
    { name: "Dual ARX X5", role: "Dev + OOD", layouts: 193, dof: "2×6-DoF · Compliant", img: "assets/studio/emb__x5.jpg" },
    { name: "Dual I2RT YAM", role: "OOD Only", layouts: 78, dof: "2×6-DoF · Industrial", img: "assets/studio/emb__yam.jpg" }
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

  // STRICTLY BLANK PLACEHOLDERS — ZERO FABRICATED SCORES
  leaderboard: {
    neon: {
      label: "Gemini 4 Neon",
      status: "Evaluation in progress across 1,470 episodes. Scores are pending.",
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
      status: "Evaluation queued for 1,470 episodes. Scores are pending.",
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
      status: "Scores for all 1,470 episodes await the joint release.",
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
