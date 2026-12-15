// RUA-Arena Structured Benchmark, Frame-Audited Media & Leaderboard Data
// Every Hero video is frame-audited (smooth kinematics, zero collisions, clear task completion).
// Side-by-Side Generalization Bench & 30-Task Explorer use 100% pure camera-locked 1280p stills.
// NOTE: All performance cells are intentionally `null` ("—") pending full multi-backbone sweeps.

window.RUA_DATA = {
  // 6 Frame-Audited, Smooth, Zero-Collision Rollouts (3 Bimanual + 3 Single-Arm across 4 Rooms & 3 Arms)
  heroReel: [
    {
      id: "d25_tray",
      short: "Tray",
      code: "D05 · Bimanual",
      title: "Bimanual Loaded Tray Carry",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      video: "assets/videos/d25_tray.mp4",
      poster: "assets/studio/shift__D25_bimanual_tray_carry__G-Scene.jpg",
      caption: "Synchronized dual-arm level transport lifting a serving tray loaded with an enamel mug and apple cleanly over a wooden barrier onto the green target mat."
    },
    {
      id: "d29_swap",
      short: "Swap",
      code: "D09 · Bimanual",
      title: "Bimanual Coaster Swap",
      domain: "Detour & Occlusion",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      video: "assets/videos/d29_swap.mp4",
      poster: "assets/studio/task__D29_bimanual_swap_coasters.jpg",
      caption: "Collision-free alternating bimanual swap exchanging a yellow enamel mug and metallic pitcher cleanly between red and blue coasters."
    },
    {
      id: "d28_hand",
      short: "Handover",
      code: "D08 · Bimanual",
      title: "Bimanual Mid-Air Handover",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      video: "assets/videos/d28_hand.mp4",
      poster: "assets/studio/task__D28_bimanual_handover.jpg",
      caption: "Left arm grasps a marker, passes it cleanly mid-air to the right gripper, and the right arm sets it neatly onto a brass dish."
    },
    {
      id: "h06_photo",
      short: "Photo",
      code: "S05 · Cross-Arm",
      title: "Restore Goal Photo (UR5e)",
      domain: "Spatial & Photo Align",
      arm: "UR5e + 2F-85",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      video: "assets/videos/h06_photo.mp4",
      poster: "assets/studio/task__H06_restore_photo.jpg",
      caption: "Zero-shot UR5e + Robotiq 2F-85 visual-difference 6D pose restoration matching a tabletop arrangement to a front reference photo."
    },
    {
      id: "h07_pencils",
      short: "Pencils",
      code: "S06 · Precision",
      title: "Color-Card Pencil Sorting",
      domain: "Semantic Sorting",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Modern Kitchen",
      roomId: "parlor",
      video: "assets/videos/h07_pencils.mp4",
      poster: "assets/studio/task__H07_pencils_by_card.jpg",
      caption: "Fine-motor micro-grasping sorting colored pencils onto a paper sheet in the exact sequence specified on the reference color card."
    },
    {
      id: "h22_cutlery",
      short: "Cutlery",
      code: "S11 · Precision",
      title: "Precision Cutlery Alignment",
      domain: "Spatial & Photo Align",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Executive Office",
      roomId: "rw_office",
      video: "assets/videos/h22_cutlery.mp4",
      poster: "assets/studio/task__H22_cutlery_align.jpg",
      caption: "Orientation-accurate single-arm placement aligning fork and knife cleanly on either side of a ceramic plate on a ribbed-ash desk."
    }
  ],

  // 8 Photorealistic Indoor Environments (1280x720 clean v5.9 Isaac Sim RTX renders, zero rusty drawer)
  rooms: [
    {
      id: "dev_wood",
      name: "Parquet Study",
      role: "Practice Workspace",
      table: "Natural ash-oak desk · walnut shelves",
      img: "assets/studio/room__dev_wood.jpg",
      desc: "Canonical development workspace used during Stage 1 practice, featuring warm herringbone parquet flooring, walnut shelving, and balanced studio lighting."
    },
    {
      id: "dev_living",
      name: "Sunlit Living Room",
      role: "Held-Out OOD Room",
      table: "Matte white table · modern sofa backdrop",
      img: "assets/studio/room__dev_living.jpg",
      desc: "Bright contemporary living room with shifted specular highlights, low-contrast matte white tabletop, and sunlit residential furniture."
    },
    {
      id: "dining",
      name: "Walnut Dining Room",
      role: "Held-Out OOD Room",
      table: "Oval walnut dining table · carved chairs",
      img: "assets/studio/room__dining.jpg",
      desc: "Rich dark walnut oval table with strong wood-grain reflections, curved boundary geometry, and a classical wooden dining room backdrop."
    },
    {
      id: "parlor",
      name: "Modern Kitchen",
      role: "Held-Out OOD Room",
      table: "Brushed steel island · potted greenery",
      img: "assets/studio/room__parlor.jpg",
      desc: "Counter-height brushed metallic bench facing an open residential kitchen island with potted plants, cabinetry, and metallic reflections."
    },
    {
      id: "rw_office",
      name: "Executive Office",
      role: "Held-Out OOD Room",
      table: "Pale ribbed-ash desk · walnut drawers",
      img: "assets/studio/room__rw_office.jpg",
      desc: "Conference-grade office setting pairing textured pale ash grain with dark architectural shelving and directional overhead lighting."
    },
    {
      id: "kitchen",
      name: "Marble Kitchen Island",
      role: "Held-Out OOD Room",
      table: "Round veined marble table · kitchen island",
      img: "assets/studio/room__kitchen.jpg",
      desc: "Circular glossy white marble table introducing specular floor/table glints and open kitchen depth clutter."
    },
    {
      id: "rw_study",
      name: "Walnut Oval Study",
      role: "Held-Out OOD Room",
      table: "Glossy walnut oval table · marble wall",
      img: "assets/studio/room__rw_study.jpg",
      desc: "Warm oval walnut lounge desk paired with UR5e cross-embodiment setups and veined architectural marble walls."
    },
    {
      id: "rw_studio",
      name: "Zen Ash Lounge",
      role: "Held-Out OOD Room",
      table: "Wide L-shaped ash desk · woven armchair",
      img: "assets/studio/room__rw_studio.jpg",
      desc: "Open timber lounge workspace with asymmetric L-desk geometry, woven seating, and natural daylight balance."
    }
  ],

  // 5 Publication Figures — integrated directly into their corresponding sections in exact paper order
  paperFigures: {
    fig1: {
      num: "Fig 1",
      label: "Fig 1 · RUA-Arena Paradigm & Visual Abstract",
      src: "assets/figures/fig1_teaser.png",
      caption: "RUA-Arena visual overview. Top: Camera-locked Isaac Sim renders of Bimanual Tray Carry (D05) across Dev and five progressive OOD shifts. Bottom: Harness-centric Practice → Freeze → Transfer paradigm, 30 core task families expanding into 539 physical instances across 6 shifts and 6 domains, and the 7-harness × 4-robot evaluation ecosystem."
    },
    fig2: {
      num: "Fig 2",
      label: "Fig 2 · Two-Stage Protocol, RGB Interface & Isolation Architecture",
      src: "assets/figures/fig2_protocol.png",
      caption: "Evaluation methodology and anti-cheat architecture. Top: Unfrozen Stage 1 development practice (81 Dev instances) separated by a SHA-256 read-only freeze gate from Stage 2 zero-shot OOD deployment (458 instances). Bottom: Real 3-camera RGB-only agent observations and 6-DoF tool API, OS-level RPC isolation firewall blocking depth/GT/test rewards, and four physical robot morphologies."
    },
    fig3: {
      num: "Fig 3",
      label: "Fig 3 · Multi-Task Controlled Shift Matrix & Language Tiers",
      src: "assets/figures/fig3_shifts_gallery.png",
      caption: "Controlled generalization across three non-overlapping manipulation families (Unstack & Uncover S09, Double-Door Cabinet D03, Lamp / Fan Articulation S01) rendered with locked camera perspectives across Dev and five OOD shifts, paired with verbatim Tier 1–3 held-out natural-language paraphrases."
    },
    fig4: {
      num: "Fig 4",
      label: "Fig 4 · 30 Core Task Families → 539 Verified Physical Instances",
      src: "assets/figures/fig4_taxonomy.png",
      caption: "Complete manipulation suite panorama: 15 single-arm families (S01–S15, 268 instances) and 15 bimanual families (D01–D15, 271 instances) expanding across 7 controlled shift regimes into 539 oracle-verified physical instances spanning 6 manipulation domains."
    },
    fig5: {
      num: "Fig 5",
      label: "Fig 5 · Split Distribution, Sweep Scale & 8 Indoor Environments",
      src: "assets/figures/fig5_stats_rooms.png",
      caption: "Dataset composition and scene diversity: balanced Single-Arm (268) vs. Bimanual (271) instance distribution across all 7 splits, per-family instance tiers totaling 1,470 isolated episodes per backbone, and all 8 photorealistic indoor rooms."
    }
  },

  // Side-by-Side Controlled Generalization Bench — 100% pure camera-locked 1280p stills + VERBATIM public_v5 prompts!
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
        Scene: "Moves the identical tray task into a dark walnut dining room with shifted lighting, curved table edge, and carved wooden chairs.",
        Object: "Swaps the crimson tray and yellow mug for an unseen blue serving tray and white porcelain cup under identical physics.",
        Task: "Structural rule shift: carries a tall lidded Dutch-oven stockpot over the barrier AND removes its lid flat onto the blue coaster.",
        Instruction: "Holds physical workspace identical while varying natural-language instructions across three held-out linguistic tiers (I1–I3).",
        Embodiment: "Zero-shot hardware swap from Dual ARX X5 to Dual I2RT YAM manipulators with distinct link kinematics and wrist offsets.",
        Compositional: "All five shifts simultaneously: walnut dining room, floral enamel stockpot + lid removal rule, Tier-3 indirect prompt, and Dual I2RT YAM."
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
        Scene: "Relocates the active-perception tower onto a matte white table inside a sunlit contemporary living room.",
        Object: "Replaces the yellow enamel mug and apple with an unseen white porcelain cup and dark pastry mesh.",
        Task: "Inverts the entire task structure from top-down unstacking to bottom-up assembly of a covered 3-layer stack in the center bay.",
        Instruction: "Evaluates held-out English paraphrases across direct, goal-oriented conversational, and indirect referential tiers.",
        Embodiment: "Swaps Franka Panda zero-shot to a 6-DoF UR5e arm fitted with an adaptive Robotiq 2F-85 gripper.",
        Compositional: "Combines sunlit living room, pastry & white mug meshes, reverse stack-assembly rule, UR5e + 2F-85 arm, and Tier-3 prompt."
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
        Scene: "Transfers the twin-door cabinet onto a brushed steel counter in a bright modern kitchen with indoor greenery.",
        Object: "Replaces the apple with an unseen dark pastry mesh while keeping cabinet kinematics fixed.",
        Task: "Inverts the goal from storing an exterior item inside to opening the cabinet and retrieving an interior box onto the green mat.",
        Instruction: "Tests held-out natural-language paraphrases across concise, intent-based, and indirect phrasing.",
        Embodiment: "Swaps Dual ARX X5 arms zero-shot to Dual I2RT YAM arms without recalibration.",
        Compositional: "Combines modern kitchen, unseen pharmaceutical box, reverse retrieval rule, Dual I2RT YAM, and Tier-3 indirect prompt."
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
        Scene: "Relocates the lamp and book into a sunlit living room with bright sofa seating and a matte white table.",
        Object: "Swaps the dark desk lamp for a minimal white lamp with distinct link geometry and specular finish.",
        Task: "Replaces the desk lamp with an articulated stand fan that must be rotated to blow toward the marked seat.",
        Instruction: "Demonstrates crisp conversational intent (Tier 2) and indirect referential phrasing (Tier 3) on the identical scene.",
        Embodiment: "Zero-shot single-arm swap from Franka Panda to UR5e + Robotiq 2F-85.",
        Compositional: "Combines sunlit living room, blue oscillating stand fan, Tier-3 indirect prompt, and UR5e + 2F-85 hardware."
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
        Scene: "Moves the hinged breadbox onto a brushed steel island in a bright modern kitchen.",
        Object: "Swaps the apple for an unseen dark pastry mesh under identical hinge mechanics.",
        Task: "Inverts the storage rule into obstacle-aware extraction of an interior item onto the left green mat.",
        Instruction: "Tests conversational request (Tier 2) and indirect object naming ('the red fruit', Tier 3).",
        Embodiment: "Zero-shot transfer from Franka Panda to UR5e + Robotiq 2F-85.",
        Compositional: "Combines modern kitchen, pastry mesh, obstacle-aware extraction rule, UR5e + 2F-85, and Tier-3 prompt."
      }
    }
  ],

  shiftAxes: [
    { id: "Dev", index: "00", badge: "Dev", title: "In-Distribution Baseline", layouts: 81, color: "#1E5647",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: [] },
    { id: "Scene", index: "01", badge: "Scene", title: "Held-Out Indoor Rooms", layouts: 74, color: "#2B5C82",
      vars: { scene: "OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["scene"] },
    { id: "Object", index: "02", badge: "Object", title: "Unseen 3D Geometry & Materials", layouts: 74, color: "#2A6F6B",
      vars: { scene: "Parquet Study", object: "Unseen 3D", task: "Dev Rule", instr: "Canonical", emb: "Dev Arm" }, changed: ["object"] },
    { id: "Task", index: "03", badge: "Task", title: "Structural Goal & Rule Shift", layouts: 74, color: "#A85122",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Rule Shift", instr: "Shifted", emb: "Dev Arm" }, changed: ["task"] },
    { id: "Instruction", index: "04", badge: "Instruction", title: "Held-Out Language Paraphrases", layouts: 81, color: "#6D4F85",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Tiers I1–I3", emb: "Dev Arm" }, changed: ["instr"] },
    { id: "Embodiment", index: "05", badge: "Embodiment", title: "Zero-Shot Cross-Embodiment Swap", layouts: 81, color: "#8C4A1C",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Canonical", emb: "UR5e / YAM" }, changed: ["emb"] },
    { id: "Compositional", index: "06", badge: "Compositional", title: "All Five Shifts Simultaneously", layouts: 74, color: "#A63838",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" }, changed: ["scene", "object", "task", "instr", "emb"] }
  ],

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM lower bound", artifact: "None (stateless)", perc: "Raw RGB", ref: "Baseline",
      practiceBehavior: "Skips development evolution completely; serves as the stateless zero-shot control baseline under the identical RGB contract.",
      transferBehavior: "Generates direct closed-loop 6-DoF actions from front and wrist RGB frames with zero persisted memory or reusable skills." },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory bank", perc: "RGB + Code", ref: "arXiv:2607.08448",
      practiceBehavior: "Logs trial trajectories and failure diagnoses into a structured episodic memory bank to steer manipulation primitives.",
      transferBehavior: "Retrieves frozen episodic lessons read-only to guide zero-shot primitive routing under novel rooms, objects, and arms." },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy scripts + helpers", perc: "RGB + Code", ref: "arXiv:2606.19980",
      practiceBehavior: "Iteratively edits executable Python control policies on Dev and commits revisions only when regression checks improve.",
      transferBehavior: "Executes the frozen best-performing policy and helper library autonomously without any test-time grading or retry loop." },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "Shared RGB stack", ref: "arXiv:2607.00272",
      practiceBehavior: "Synthesizes, tests, and unit-verifies reusable Python manipulation skills over the shared SAM 3.1 / Depth-Anything-3 RGB stack.",
      transferBehavior: "Composes frozen verified skills zero-shot to generalize across unseen geometries, rule inversions, and swapped embodiments." },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + failure lessons", perc: "RGB + Code", ref: "arXiv:2610.18867",
      practiceBehavior: "Couples fast executable code trials with reflective failure distillation into separate skill modules and natural-language lessons.",
      transferBehavior: "Consults frozen skills and distilled lessons read-only to adapt closed-loop code synthesis on held-out OOD layouts." },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skill tree", perc: "RGB + Code", ref: "arXiv:2610.12424",
      practiceBehavior: "Decomposes tasks top-down via specialized planner and coder roles, iteratively refining atomic and composite skills on Dev.",
      transferBehavior: "Deploys the frozen hierarchical skill tree autonomously across shifted physical rules and cross-embodiment hardware." },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge base", perc: "Shared RGB stack", ref: "arXiv:2611.33915",
      practiceBehavior: "Distills structured physical priors, grasp heuristics, and precondition rules from development rollouts into a knowledge base.",
      transferBehavior: "Conditions zero-shot closed-loop control on the frozen execution-knowledge base under strict process isolation." }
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
    { name: "RUA-Arena (Ours)", venue: "New Benchmark", url: "#overview", ours: true, checks: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
  ],

  // STRICTLY BLANK PLACEHOLDERS — ZERO FABRICATED SCORES
  leaderboard: {
    neon: {
      label: "Gemini 4 Neon",
      status: "Full 30-family × 7-split × 7-harness (1,470 isolated episodes) sweep in progress",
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
      status: "Full 30-family × 7-split × 7-harness (1,470 isolated episodes) sweep queued",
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
      status: "Full 30-family × 7-split × 7-harness (1,470 isolated episodes) awaiting unified release",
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

  // ALL 30 CORE TASK FAMILIES — PURE 1280p STUDIO STILLS (ZERO BUGGY VIDEOS), EXACT 539 SUM
  tasks: [
    { num: 1, code: "S01", name: "Lamp on Book", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H01_lamp_on_book.jpg", desc: "Aim an articulated desk lamp head onto an open book (Task shift: aim a table fan toward a marked seat)." },
    { num: 2, code: "S02", name: "Unfold Basket", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H03_unfold_basket.jpg", desc: "Unfold collapsible basket walls and clear the unobstructed interior storage bay." },
    { num: 3, code: "S03", name: "Child Safety Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H04_child_safety.jpg", desc: "Commonsense hazard triage into a carton and sequential flap closing (Task shift: dual-zone tray triage)." },
    { num: 4, code: "S04", name: "Laptop Workspace", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H05_laptop_space.jpg", desc: "Reposition and rotate an open laptop to clear the workspace while facing the user." },
    { num: 5, code: "S05", name: "Restore Goal Photo", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H06_restore_photo.jpg", desc: "Visual-difference 6D pose restoration against a front-view reference goal photo." },
    { num: 6, code: "S06", name: "Pencils by Card", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H07_pencils_by_card.jpg", desc: "Color-card ordered object alignment (Task shift: ordered vertical block tower)." },
    { num: 7, code: "S07", name: "Shelf Book Insert", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H11_shelf_book_insert.jpg", desc: "Precision upright book insertion into a narrow multi-bay bookshelf slot." },
    { num: 8, code: "S08", name: "Detour Board Push", arm: "single", domain: "Detour & Occlusion", layouts: 7, img: "assets/studio/task__H15_detour_board_push.jpg", desc: "Planar object pushing past obstacles (Task shift: navigating around a fragile detour barrier)." },
    { num: 9, code: "S09", name: "Unstack & Uncover", arm: "single", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__H17_unstack_uncover.jpg", desc: "Active-perception occlusion unstacking (Task shift: reverse bottom-up assembly of a covered 3-layer stack)." },
    { num: 10, code: "S10", name: "Breadbox Storage", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H21_breadbox_store.jpg", desc: "Articulated hinged breadbox storage (Task shift: obstacle-aware extraction of an interior pastry)." },
    { num: 11, code: "S11", name: "Cutlery Alignment", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H22_cutlery_align.jpg", desc: "Fine-motor 2D orientation alignment of utensils onto a structured placemat." },
    { num: 12, code: "S12", name: "Graduated Dish Stack", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H23_graduated_dish_stack.jpg", desc: "Concentric size-ordered dish stacking and plate transfer without tipping." },
    { num: 13, code: "S13", name: "Trash Bin Disposal", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H26_trash_bin_dispose.jpg", desc: "Articulated swing-lid trash bin opening and semantic item disposal." },
    { num: 14, code: "S14", name: "Multi-Drawer Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H27_multi_drawer_sort.jpg", desc: "Multi-tier drawer actuation and category-conditioned interior sorting." },
    { num: 15, code: "S15", name: "Toolbox Unlatch", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H28_toolbox_unlatch_open.jpg", desc: "Sequential mechanical latch release followed by hinged toolbox lid opening." },
    { num: 16, code: "D01", name: "Notebook from Stack", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D2_notebook_from_stack.jpg", desc: "Compliant bimanual stabilization of an upper stack while extracting the bottom notebook." },
    { num: 17, code: "D02", name: "Spring Drawer Hold", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D3_spring_drawer.jpg", desc: "Force-holding a self-closing spring drawer during item insertion (Task shift: hinged toolbox)." },
    { num: 18, code: "D03", name: "Double-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D23_double_door_cabinet.jpg", desc: "Bimanual twin-door cabinet storage (Task shift: open doors and retrieve interior medicine box)." },
    { num: 19, code: "D04", name: "Sliding-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D24_sliding_door_cabinet.jpg", desc: "Bimanual sliding-door cabinet actuation and coordinated target retrieval." },
    { num: 20, code: "D05", name: "Bimanual Tray Carry", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D25_bimanual_tray_carry.jpg", desc: "Synchronized dual-arm level transport of a loaded serving tray (Task shift: carry stockpot & remove lid)." },
    { num: 21, code: "D06", name: "Sleeve Slide Extract", arm: "dual", domain: "Compliant & Force Control", layouts: 13, img: "assets/studio/task__D26_bimanual_sleeve_slide.jpg", desc: "Bimanual outer-sleeve stabilization paired with controlled axial sliding extraction." },
    { num: 22, code: "D07", name: "Carton Unpack", arm: "dual", domain: "Bimanual Transport", layouts: 7, img: "assets/studio/task__D27_bimanual_carton_unpack.jpg", desc: "Holding spring-back carton flaps open while unpacking an interior target object." },
    { num: 23, code: "D08", name: "Bimanual Handover", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D28_bimanual_handover.jpg", desc: "Mid-workspace left-to-right bimanual object transfer and coordinated re-grasp." },
    { num: 24, code: "D09", name: "Coaster Swap", arm: "dual", domain: "Detour & Occlusion", layouts: 21, img: "assets/studio/task__D29_bimanual_swap_coasters.jpg", desc: "Simultaneous cross-reach swap of two objects across target coasters without collision." },
    { num: 25, code: "D10", name: "Laptop Stabilize Open", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D30_laptop_stabilize_open.jpg", desc: "Stabilizing a laptop chassis base with one arm while smoothly lifting the hinged screen." },
    { num: 26, code: "D11", name: "Drawer Kit Packing", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D31_drawer_kit_bimanual.jpg", desc: "Coordinated dual-arm drawer stabilization and multi-item workshop kit packing." },
    { num: 27, code: "D12", name: "Pitcher Pour", arm: "dual", domain: "Bimanual Transport", layouts: 10, img: "assets/studio/task__D32_bimanual_pitcher_pour.jpg", desc: "Bimanual receiving-cup stabilization paired with controlled pitcher pouring motion." },
    { num: 28, code: "D13", name: "Sweep into Dustpan", arm: "dual", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__D33_bimanual_sweep_dustpan.jpg", desc: "Holding a dustpan flush against the tabletop while sweeping target debris inside." },
    { num: 29, code: "D14", name: "Dual-Bin Sorting", arm: "dual", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__D34_bimanual_dual_sort.jpg", desc: "Concurrent bilateral sorting of workspace objects into left and right semantic bins." },
    { num: 30, code: "D15", name: "Long-Bar Reorient", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D35_bimanual_bar_reorient.jpg", desc: "Coordinated dual-end grasping and long-bar orientation transfer across the workspace." }
  ]
};
