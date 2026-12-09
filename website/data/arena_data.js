// RUA-Arena Structured Benchmark, Media & Leaderboard Data
// NOTE: All model/harness performance cells are intentionally `null` ("—")
// pending verified 1,470-episode sweeps per base model.

window.RUA_DATA = {
  heroMosaic: [
    {
      id: "d3",
      title: "Spring Drawer Hold",
      domain: "Compliant Control",
      arm: "Dual ARX X5",
      video: "assets/videos/d3_dev.mp4",
      poster: "assets/fancy/D3_spring_drawer__Dev.png",
      caption: "Force-holding a self-closing spring drawer with one arm while inserting the target item."
    },
    {
      id: "h04",
      title: "Child Safety Sorting",
      domain: "Semantic Sorting",
      arm: "Franka Panda",
      video: "assets/videos/h04_child.mp4",
      poster: "assets/fancy/H04_child_safety__G-Scene.png",
      caption: "Commonsense toddler-safety hazard triage into a carton inside a held-out ribbed-wood office."
    },
    {
      id: "d23",
      title: "Double-Door Cabinet",
      domain: "Articulated",
      arm: "Dual ARX X5",
      video: "assets/videos/d23_cabinet.mp4",
      poster: "assets/fancy/D23_double_door_cabinet__Dev.png",
      caption: "Coordinated bimanual opening of double hinged cabinet doors and interior retrieval."
    },
    {
      id: "d25",
      title: "Bimanual Tray Carry",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      video: "assets/videos/d25_tray.mp4",
      poster: "assets/crops/oblique_D25_bimanual.jpg",
      caption: "Synchronized dual-arm level transport of a loaded serving tray without tipping."
    },
    {
      id: "h01",
      title: "Lamp / Fan Articulation",
      domain: "Articulated",
      arm: "UR5e + 2F-85",
      video: "assets/videos/h01_lamp.mp4",
      poster: "assets/fancy/H01_lamp_on_book__G-All.png",
      caption: "Simultaneous compositional transfer: living room, stand fan rule shift, and UR5e swap."
    },
    {
      id: "d30",
      title: "Laptop Stabilize Open",
      domain: "Compliant Control",
      arm: "Dual ARX X5",
      video: "assets/videos/d30_laptop.mp4",
      poster: "assets/crops/room_dev_wood.jpg",
      caption: "Stabilizing a laptop chassis base with one arm while smoothly lifting its hinged lid."
    },
    {
      id: "d2",
      title: "Notebook from Stack",
      domain: "Compliant Control",
      arm: "Dual I2RT YAM",
      video: "assets/videos/d2_notebook.mp4",
      poster: "assets/crops/oblique_D2_notebook.jpg",
      caption: "Compliant bimanual hold of an upper book stack while extracting the bottom notebook."
    },
    {
      id: "d32",
      title: "Pitcher Pour",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      video: "assets/videos/d32_pour.mp4",
      poster: "assets/crops/oblique_D32_bimanual.jpg",
      caption: "Stabilizing a receiving cup while executing a controlled bimanual pouring motion."
    },
    {
      id: "h21",
      title: "Breadbox Storage",
      domain: "Articulated",
      arm: "Franka Panda",
      video: "assets/videos/h21_breadbox.mp4",
      poster: "assets/crops/oblique_H21_breadbox.jpg",
      caption: "Articulated hinged breadbox open, interior placement, and clean lid closing."
    }
  ],

  paperFigures: [
    {
      id: "fig1",
      label: "Fig 1 · Paradigm Teaser",
      src: "assets/figures/fig1_teaser.png",
      caption: "Overview of RUA-Arena. (a) Prior benchmarks fix a single wrapper to compare base models. (b) RUA-Arena fixes the base model and RGB-only sensor interface to benchmark competing self-improving harnesses through Practice → Freeze → Transfer. (c) Real Isaac Sim renders of bimanual force-holding across controlled distribution shifts."
    },
    {
      id: "fig2",
      label: "Fig 2 · Multi-Task Shift Matrix",
      src: "assets/figures/fig2_shifts_gallery.png",
      caption: "Controlled generalization across diverse single-arm and bimanual tasks. Each row illustrates a task under its development baseline and five progressive OOD shifts—culminating in simultaneous 5-in-1 compositional transfer."
    },
    {
      id: "fig3",
      label: "Fig 3 · 30-Task Taxonomy",
      src: "assets/figures/fig3_taxonomy.png",
      caption: "Hierarchical task taxonomy and representative environments in RUA-Arena. Left: Two-ring sunburst cataloging all 30 tasks (15 single-arm, 15 bimanual) and 539 verified layouts across six manipulation domains. Right: Representative Isaac Sim renders."
    },
    {
      id: "fig5",
      label: "Fig 5 · Dataset & Rooms",
      src: "assets/figures/fig5_stats_rooms.png",
      caption: "Dataset statistics and indoor scene diversity across all seven evaluation splits (539 verified layouts), four physical robot platforms, and six photorealistic indoor rooms."
    }
  ],

  shiftDemos: [
    {
      id: "d3",
      label: "Spring Drawer Hold",
      badge: "Bimanual · Video + Stills",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      hasVideo: true,
      videos: {
        Dev: "assets/videos/d3_dev.mp4",
        Scene: "assets/videos/d3_scene.mp4",
        Object: "assets/videos/d3_object.mp4",
        Task: "assets/videos/d3_task.mp4",
        Instruction: null,
        Embodiment: "assets/videos/d3_emb.mp4",
        Compositional: "assets/videos/d3_comp.mp4"
      },
      images: {
        Dev: "assets/fancy/D3_spring_drawer__Dev.png",
        Scene: "assets/fancy/D3_spring_drawer__G-Scene.png",
        Object: "assets/fancy/D3_spring_drawer__G-Obj.png",
        Task: "assets/fancy/D3_spring_drawer__G-Task.png",
        Instruction: "assets/fancy/D3_spring_drawer__G-Instr.png",
        Embodiment: "assets/fancy/D3_spring_drawer__G-Emb.png",
        Compositional: "assets/fancy/D3_spring_drawer__G-All.png"
      },
      notes: {
        Dev: "Canonical wood-desk workspace with a red self-closing spring drawer and Dual ARX X5 arms.",
        Scene: "Transfers the spring-drawer task into a sunlit living room with altered lighting, table elevation, and background.",
        Object: "Replaces the red drawer with an unseen teal metallic multi-drawer chest featuring distinct handle geometry.",
        Task: "Changes the physical mechanism and rule from a self-closing drawer to a yellow hinged toolbox lid.",
        Instruction: "Rephrases the manipulation goal using held-out English paraphrases across three linguistic complexity tiers.",
        Embodiment: "Swaps the robot arms zero-shot from Dual ARX X5 to Dual I2RT YAM with distinct kinematics and link lengths.",
        Compositional: "Activates all five shifts simultaneously: held-out indoor room, unseen container/mechanism, zero-shot Dual I2RT YAM arm swap, and paraphrased instruction."
      }
    },
    {
      id: "h01",
      label: "Lamp / Fan Articulation",
      badge: "Single-Arm · High-Res Stills",
      armPair: "Franka Panda → UR5e + 2F-85",
      hasVideo: false,
      videos: {},
      images: {
        Dev: "assets/fancy/H01_lamp_on_book__Dev.png",
        Scene: "assets/fancy/H01_lamp_on_book__G-Scene.png",
        Object: "assets/fancy/H01_lamp_on_book__G-Obj.png",
        Task: "assets/fancy/H01_lamp_on_book__G-Task.png",
        Instruction: "assets/fancy/H01_lamp_on_book__G-Instr.png",
        Embodiment: "assets/fancy/H01_lamp_on_book__G-Emb.png",
        Compositional: "assets/fancy/H01_lamp_on_book__G-All.png"
      },
      notes: {
        Dev: "Franka Panda aims an articulated desk lamp head onto an open book in the canonical wood-desk workspace.",
        Scene: "Moves the task into a modern TV living room with new illumination, furniture, and table surface.",
        Object: "Replaces the articulated desk lamp with an unseen minimal white lamp of different geometry and surface finish.",
        Task: "Shifts the articulated target from aiming a desk lamp to rotating a stand fan toward a target seat.",
        Instruction: "Evaluates held-out natural-language paraphrases while keeping the physical layout unchanged.",
        Embodiment: "Zero-shot hardware swap from Franka Panda to UR5e equipped with a Robotiq 2F-85 gripper.",
        Compositional: "Combines TV living room, stand fan rule shift, paraphrased specification, and UR5e + 2F-85 hardware."
      }
    },
    {
      id: "h04",
      label: "Child Safety Sorting",
      badge: "Single-Arm · High-Res Stills",
      armPair: "Franka Panda → UR5e + 2F-85",
      hasVideo: false,
      videos: {},
      images: {
        Dev: "assets/fancy/H04_child_safety__Dev.png",
        Scene: "assets/fancy/H04_child_safety__G-Scene.png",
        Object: "assets/fancy/H04_child_safety__G-Obj.png",
        Task: "assets/fancy/H04_child_safety__G-Task.png",
        Instruction: "assets/fancy/H04_child_safety__G-Instr.png",
        Embodiment: "assets/fancy/H04_child_safety__G-Emb.png",
        Compositional: "assets/fancy/H04_child_safety__G-All.png"
      },
      notes: {
        Dev: "Franka Panda identifies child-unsafe hazards, packs them inside a shipping carton, and folds the flaps shut.",
        Scene: "Relocates the sorting setup into a ribbed-wood office with distinct reflections and backdrop geometry.",
        Object: "Swaps hazards, safe toys, and containers with disjoint 3D meshes, shapes, and surface materials.",
        Task: "Changes the task structure from carton packing to dual-zone tray triage separating hazard and safe groups.",
        Instruction: "Rephrases commonsense safety instructions across three held-out linguistic complexity tiers.",
        Embodiment: "Zero-shot single-arm transfer from Franka Panda to UR5e + Robotiq 2F-85 on the same scene.",
        Compositional: "All five shifts active together: ribbed-wood office, unseen items, dual-zone tray rule, UR5e arm, and paraphrase."
      }
    },
    {
      id: "d23",
      label: "Double-Door Cabinet",
      badge: "Bimanual · High-Res Stills",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      hasVideo: false,
      videos: {},
      images: {
        Dev: "assets/fancy/D23_double_door_cabinet__Dev.png",
        Scene: "assets/fancy/D23_double_door_cabinet__G-Scene.png",
        Object: "assets/fancy/D23_double_door_cabinet__G-Obj.png",
        Task: "assets/fancy/D23_double_door_cabinet__G-Task.png",
        Instruction: "assets/fancy/D23_double_door_cabinet__G-Instr.png",
        Embodiment: "assets/fancy/D23_double_door_cabinet__G-Emb.png",
        Compositional: "assets/fancy/D23_double_door_cabinet__G-All.png"
      },
      notes: {
        Dev: "Dual ARX X5 arms open both hinged cabinet doors and retrieve the target object stored inside.",
        Scene: "Transfers the cabinet into a bright modern parlor with altered ambient illumination and room geometry.",
        Object: "Substitutes unseen target objects and novel materials while keeping cabinet kinematics fixed.",
        Task: "Inverts the task rule from retrieving an interior item to packing an exterior object inside and closing doors.",
        Instruction: "Tests held-out natural-language paraphrases on the identical physical cabinet configuration.",
        Embodiment: "Swaps Dual ARX X5 arms zero-shot to Dual I2RT YAM arms without retraining or recalibration.",
        Compositional: "Simultaneously combines modern parlor, unseen object, reverse pack rule, Dual I2RT YAM, and paraphrase."
      }
    }
  ],

  shiftAxes: [
    {
      id: "Dev",
      index: "00",
      badge: "Dev",
      title: "In-Distribution Baseline",
      layouts: 81,
      color: "#334155",
      vars: { scene: "Wood Desk", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "Dev Arm" },
      changed: []
    },
    {
      id: "Scene",
      index: "01",
      badge: "Scene",
      title: "Held-Out Indoor Rooms",
      layouts: 74,
      color: "#2563EB",
      vars: { scene: "4 OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "Dev Arm" },
      changed: ["scene"]
    },
    {
      id: "Object",
      index: "02",
      badge: "Object",
      title: "Unseen 3D Geometry & Materials",
      layouts: 74,
      color: "#0F766E",
      vars: { scene: "Wood Desk", object: "Unseen 3D", task: "Dev Rule", instr: "Default", emb: "Dev Arm" },
      changed: ["object"]
    },
    {
      id: "Task",
      index: "03",
      badge: "Task",
      title: "Structural Goal & Rule Shift",
      layouts: 74,
      color: "#C2410C",
      vars: { scene: "Wood Desk", object: "Dev Assets", task: "Rule Shift", instr: "Default", emb: "Dev Arm" },
      changed: ["task"]
    },
    {
      id: "Instruction",
      index: "04",
      badge: "Instruction",
      title: "Held-Out Language Paraphrases",
      layouts: 81,
      color: "#7C3AED",
      vars: { scene: "Wood Desk", object: "Dev Assets", task: "Dev Rule", instr: "3 Tiers", emb: "Dev Arm" },
      changed: ["instr"]
    },
    {
      id: "Embodiment",
      index: "05",
      badge: "Embodiment",
      title: "Zero-Shot Cross-Embodiment Swap",
      layouts: 81,
      color: "#B45309",
      vars: { scene: "Wood Desk", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "UR5e / YAM" },
      changed: ["emb"]
    },
    {
      id: "Compositional",
      index: "06",
      badge: "Compositional",
      title: "All Five Shifts Simultaneously",
      layouts: 74,
      color: "#B91C1C",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" },
      changed: ["scene", "object", "task", "instr", "emb"]
    }
  ],

  harnesses: [
    {
      id: "zero_shot",
      name: "Pure VLM Zero-Shot",
      mech: "Stateless VLM lower bound",
      artifact: "None (stateless)",
      perc: "Raw RGB",
      ref: "Baseline",
      practiceBehavior: "Skips development evolution completely; serves as the stateless zero-shot control baseline.",
      transferBehavior: "Generates direct closed-loop actions from multi-view RGB images with zero persisted memory or skills."
    },
    {
      id: "rpent",
      name: "RPent",
      mech: "Memory-guided primitive retry",
      artifact: "Episodic memory bank",
      perc: "RGB + Code",
      ref: "arXiv:2607.08448",
      practiceBehavior: "Logs trial outcomes and failure corrections into episodic memory to steer manipulation primitives.",
      transferBehavior: "Retrieves frozen episodic lessons read-only to guide zero-shot primitive selection on unseen shifts."
    },
    {
      id: "enpire",
      name: "ENPIRE",
      mech: "Regression-gated policy loop",
      artifact: "Policy scripts + helpers",
      perc: "RGB + Code",
      ref: "arXiv:2606.19980",
      practiceBehavior: "Iteratively patches executable control policies on Dev and accepts edits only when regression checks improve.",
      transferBehavior: "Deploys the frozen best-performing policy and helper modules autonomously without test-time grading."
    },
    {
      id: "aspire",
      name: "ASPIRE",
      mech: "Verified programmatic skill discovery",
      artifact: "Modular skill library",
      perc: "Shared RGB stack",
      ref: "arXiv:2607.00272",
      practiceBehavior: "Synthesizes, tests, and verifies reusable Python manipulation skills over the shared RGB perception stack.",
      transferBehavior: "Composes frozen verified skills zero-shot to handle novel rooms, unseen geometries, and swapped arms."
    },
    {
      id: "embodiedevo",
      name: "EmbodiedEvo",
      mech: "Dual-system coding evolution",
      artifact: "Skills + failure lessons",
      perc: "RGB + Code",
      ref: "arXiv:2610.18867",
      practiceBehavior: "Pairs fast code execution with reflective failure distillation into separate skill modules and text lessons.",
      transferBehavior: "Consults frozen skills and distilled lessons read-only to adapt code synthesis to OOD layouts."
    },
    {
      id: "roborsi",
      name: "RoboRSI",
      mech: "Top-down multi-agent skill refinement",
      artifact: "Hierarchical skill tree",
      perc: "RGB + Code",
      ref: "arXiv:2610.12424",
      practiceBehavior: "Decomposes tasks top-down via specialized planner and coder roles, refining atomic and composite skills.",
      transferBehavior: "Executes the frozen hierarchical skill tree autonomously across shifted physical rules and embodiments."
    },
    {
      id: "seek",
      name: "SEEK",
      mech: "Structured execution knowledge",
      artifact: "Structured knowledge base",
      perc: "Shared RGB stack",
      ref: "arXiv:2611.33915",
      practiceBehavior: "Extracts structured physical priors, grasp heuristics, and precondition rules from development rollouts.",
      transferBehavior: "Conditions zero-shot closed-loop control on the frozen execution-knowledge base under strict isolation."
    }
  ],

  embodiments: [
    {
      name: "Franka Panda",
      role: "Dev · Single-Arm",
      layouts: 191,
      dof: "7-DoF + Parallel Jaw",
      pair: "Single-Arm Source",
      img: "assets/fancy/H01_lamp_on_book__Dev.png",
      color: "#1D6E62"
    },
    {
      name: "UR5e + Robotiq 2F-85",
      role: "OOD · Single-Arm",
      layouts: 77,
      dof: "6-DoF + Adaptive 2F-85",
      pair: "Zero-Shot Target",
      img: "assets/fancy/H01_lamp_on_book__G-Emb.png",
      color: "#295B8A"
    },
    {
      name: "Dual ARX X5",
      role: "Dev · Bimanual",
      layouts: 193,
      dof: "Dual 6-DoF Compliant",
      pair: "Bimanual Source",
      img: "assets/fancy/D3_spring_drawer__Dev.png",
      color: "#9C4A1A"
    },
    {
      name: "Dual I2RT YAM",
      role: "OOD · Bimanual",
      layouts: 78,
      dof: "Dual 6-DoF Industrial",
      pair: "Zero-Shot Target",
      img: "assets/fancy/D3_spring_drawer__G-Emb.png",
      color: "#B45309"
    }
  ],

  stats: {
    domains: [
      { name: "Articulated Mechanisms", count: 6, color: "#9C4A1A" },
      { name: "Compliant & Force Control", count: 5, color: "#C87A32" },
      { name: "Bimanual Transport", count: 5, color: "#1D6E62" },
      { name: "Semantic Sorting", count: 5, color: "#295B8A" },
      { name: "Spatial & Photo Align", count: 5, color: "#5F7FA0" },
      { name: "Detour & Occlusion", count: 4, color: "#6D5486" }
    ],
    splits: [
      { label: "Dev", single: 40, dual: 41 },
      { label: "Scene", single: 37, dual: 37 },
      { label: "Object", single: 37, dual: 37 },
      { label: "Task", single: 37, dual: 37 },
      { label: "Instr.", single: 40, dual: 41 },
      { label: "Emb.", single: 40, dual: 41 },
      { label: "Comp.", single: 37, dual: 37 }
    ],
    rooms: [
      { name: "Wood Desk", tag: "Dev Baseline", img: "assets/crops/room_dev_wood.jpg" },
      { name: "Living Room", tag: "OOD Scene", img: "assets/crops/room_dev_living.jpg" },
      { name: "Modern Parlor", tag: "OOD Scene", img: "assets/crops/room_parlor.jpg" },
      { name: "Dining Room", tag: "OOD Scene", img: "assets/crops/room_dining.jpg" },
      { name: "Home Study", tag: "OOD Scene", img: "assets/crops/room_study.jpg" },
      { name: "Marble Kitchen", tag: "OOD Scene", img: "assets/crops/room_kitchen.jpg" }
    ]
  },

  marqueeRow1: [
    { title: "Spring Drawer Hold", domain: "Compliant Control", arm: "Bimanual", video: "assets/videos/d3_dev.mp4", poster: "assets/fancy/D3_spring_drawer__Dev.png", desc: "Force-hold self-closing spring drawer while placing target item inside." },
    { title: "Child Safety Sorting", domain: "Semantic Sorting", arm: "Single-Arm", video: "assets/videos/h04_child.mp4", poster: "assets/fancy/H04_child_safety__G-Scene.png", desc: "Triage child-unsafe hazards into carton and fold closing flaps." },
    { title: "Double-Door Cabinet", domain: "Articulated", arm: "Bimanual", video: "assets/videos/d23_cabinet.mp4", poster: "assets/fancy/D23_double_door_cabinet__Dev.png", desc: "Open double cabinet doors simultaneously and retrieve target object." },
    { title: "Lamp / Fan Articulation", domain: "Articulated", arm: "Single-Arm", video: "assets/videos/h01_lamp.mp4", poster: "assets/fancy/H01_lamp_on_book__G-All.png", desc: "Aim articulated desk lamp onto book or rotate stand fan under task shift." },
    { title: "Bimanual Tray Carry", domain: "Transport", arm: "Bimanual", video: "assets/videos/d25_tray.mp4", poster: "assets/crops/oblique_D25_bimanual.jpg", desc: "Carry a loaded serving tray level across workspace without spilling." },
    { title: "Restore Goal Photo", domain: "Spatial Align", arm: "Single-Arm", video: "assets/videos/h06_photo.mp4", poster: "assets/crops/oblique_H06_restore.jpg", desc: "Restore tabletop 6D object poses to match a reference front photo." }
  ],

  marqueeRow2: [
    { title: "Notebook from Stack", domain: "Compliant Control", arm: "Bimanual", video: "assets/videos/d2_notebook.mp4", poster: "assets/crops/oblique_D2_notebook.jpg", desc: "Stabilize upper stack compliantly while extracting the bottom notebook." },
    { title: "Breadbox Storage", domain: "Articulated", arm: "Single-Arm", video: "assets/videos/h21_breadbox.mp4", poster: "assets/crops/oblique_H21_breadbox.jpg", desc: "Open hinged breadbox lid, store or extract target item, and close cleanly." },
    { title: "Pitcher Pour", domain: "Transport", arm: "Bimanual", video: "assets/videos/d32_pour.mp4", poster: "assets/crops/oblique_D32_bimanual.jpg", desc: "Stabilize cup with one arm while pouring smoothly from a pitcher." },
    { title: "Pencils by Card", domain: "Semantic Sorting", arm: "Single-Arm", video: "assets/videos/h07_pencils.mp4", poster: "assets/crops/room_study.jpg", desc: "Sort and align items following an ordered color-card specification." },
    { title: "Laptop Stabilize Open", domain: "Compliant Control", arm: "Bimanual", video: "assets/videos/d30_laptop.mp4", poster: "assets/crops/room_dev_wood.jpg", desc: "Hold laptop chassis steady while lifting the hinged display open." },
    { title: "Detour Board Push", domain: "Detour & Occl.", arm: "Single-Arm", video: "assets/videos/h15_detour.mp4", poster: "assets/crops/oblique_H15_detour.jpg", desc: "Push object smoothly around a barrier without knocking obstacles." }
  ],

  comparisonRows: [
    { name: "CaP-Bench (CaP-X)", venue: "ICML 2026", url: "https://arxiv.org/abs/2603.22435", checks: [1, 0, 1, 0, 0, 1, 0, 0, 0] },
    { name: "RoboDojo", venue: "arXiv 2607", url: "https://arxiv.org/abs/2607.04434", checks: [1, 0, 1, 0, 0, 0, 0, 0, 0] },
    { name: "EmbodiedSWE", venue: "arXiv 2609", url: "https://arxiv.org/abs/2609.27308", checks: [1, 1, 0, 0, 0, 0, 0, 0, 0] },
    { name: "RobotAgentBench", venue: "arXiv 2610", url: "https://arxiv.org/abs/2610.34649", checks: [1, 0, 1, 0, 0, 1, 0, 0, 0] },
    { name: "Embodied First Exam", venue: "arXiv 2611", url: "https://arxiv.org/abs/2611.12177", checks: [1, 1, 0, 0, 0, 1, 0, 0, 0] },
    { name: "RoboWild", venue: "XLANG 2026", url: "https://robowild.xlang.ai", checks: [1, 1, 1, 0, 0, 1, 0, 0, 0] },
    { name: "EmbodiVerse", venue: "arXiv 2612", url: "https://arxiv.org/abs/2612.04362", checks: [1, 1, 1, 0, 0, 1, 0, 0, 0] },
    { name: "RUA-Arena (Ours)", venue: "ICML 2027 Sub.", url: "#overview", ours: true, checks: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
  ],

  // STRICTLY BLANK PLACEHOLDERS ("没有结果就留空") — NO FABRICATED SCORES
  leaderboard: {
    neon: {
      label: "Gemini 4 Neon",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) sweep in progress",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null }
      ]
    },
    gpt62: {
      label: "GPT-6.2-Extra",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) sweep queued",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null }
      ]
    },
    luna: {
      label: "GPT-6-Luna",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) awaiting unified release",
      rows: [
        { id: "zero_shot", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "rpent", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "enpire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "aspire", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "embodiedevo", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "roborsi", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null },
        { id: "seek", dev: null, scene: null, object: null, task: null, instr: null, emb: null, comp: null, ood: null, score: null, gap: null, drsi: null }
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

  tasks: [
    { num: 1, name: "Lamp on Book", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/H01_lamp_on_book__G-All.png", video: "assets/videos/h01_lamp.mp4", desc: "Aim an articulated desk lamp head onto an open book (Task shift: rotate a stand fan toward a target seat)." },
    { num: 2, name: "Unfold Basket", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/crops/oblique_H03_unfold.jpg", video: null, desc: "Unfold collapsible basket walls and clear the unobstructed interior storage bay." },
    { num: 3, name: "Child Safety Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/fancy/H04_child_safety__G-Scene.png", video: "assets/videos/h04_child.mp4", desc: "Commonsense hazard triage into a carton and sequential flap closing (Task shift: dual-zone tray triage)." },
    { num: 4, name: "Laptop Workspace", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_dev_wood.jpg", video: null, desc: "Reposition and rotate an open laptop to clear the workspace while facing the user." },
    { num: 5, name: "Restore Goal Photo", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/oblique_H06_restore.jpg", video: "assets/videos/h06_photo.mp4", desc: "Visual-difference 6D pose restoration against a front-view reference goal photo." },
    { num: 6, name: "Pencils by Card", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/crops/room_study.jpg", video: "assets/videos/h07_pencils.mp4", desc: "Color-card ordered object alignment (Task shift: ordered vertical block tower)." },
    { num: 7, name: "Shelf Book Insert", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_parlor.jpg", video: null, desc: "Precision upright book insertion into a narrow multi-bay bookshelf slot." },
    { num: 8, name: "Detour Board Push", arm: "single", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/oblique_H15_detour.jpg", video: "assets/videos/h15_detour.mp4", desc: "Planar object pushing past obstacles (Task shift: navigating around a fragile detour barrier)." },
    { num: 9, name: "Unstack & Uncover", arm: "single", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/room_dev_living.jpg", video: null, desc: "Active-perception occlusion search, unstacking, and target relocation." },
    { num: 10, name: "Breadbox Storage", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/crops/oblique_H21_breadbox.jpg", video: "assets/videos/h21_breadbox.mp4", desc: "Articulated hinged breadbox open → store or extract item → close sequence." },
    { num: 11, name: "Cutlery Alignment", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_dining.jpg", video: null, desc: "Fine-motor 2D orientation alignment of utensils onto a structured placemat." },
    { num: 12, name: "Graduated Dish Stack", arm: "single", domain: "Spatial & Photo Align", layouts: 13, img: "assets/crops/room_kitchen.jpg", video: null, desc: "Concentric size-ordered dish stacking and plate transfer without tipping." },
    { num: 13, name: "Trash Bin Disposal", arm: "single", domain: "Semantic Sorting", layouts: 10, img: "assets/fancy/H04_child_safety__G-Obj.png", video: null, desc: "Articulated swing-lid trash bin opening and semantic item disposal." },
    { num: 14, name: "Multi-Drawer Sorting", arm: "single", domain: "Semantic Sorting", layouts: 7, img: "assets/fancy/D3_spring_drawer__G-Obj.png", video: null, desc: "Multi-tier drawer actuation and category-conditioned interior sorting." },
    { num: 15, name: "Toolbox Unlatch", arm: "single", domain: "Articulated Mechanisms", layouts: 7, img: "assets/crops/oblique_H28_toolbox.jpg", video: null, desc: "Sequential mechanical latch release followed by hinged toolbox lid opening." },
    { num: 16, name: "Notebook from Stack", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/oblique_D2_notebook.jpg", video: "assets/videos/d2_notebook.mp4", desc: "Compliant bimanual stabilization of an upper stack while extracting the bottom notebook." },
    { num: 17, name: "Spring Drawer Hold", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/fancy/D3_spring_drawer__G-All.png", video: "assets/videos/d3_dev.mp4", desc: "Force-holding a self-closing spring drawer during item insertion (Task shift: hinged toolbox)." },
    { num: 18, name: "Double-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/D23_double_door_cabinet__G-Scene.png", video: "assets/videos/d23_cabinet.mp4", desc: "Coordinated bimanual opening of double-door cabinet doors and interior item transfer." },
    { num: 19, name: "Sliding-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/D23_double_door_cabinet__Dev.png", video: null, desc: "Bimanual sliding-door cabinet actuation and coordinated target retrieval." },
    { num: 20, name: "Bimanual Tray Carry", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/crops/oblique_D25_bimanual.jpg", video: "assets/videos/d25_tray.mp4", desc: "Synchronized dual-arm level transport of a loaded serving tray without spilling." },
    { num: 21, name: "Sleeve Slide Extract", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/oblique_D2_notebook.jpg", video: null, desc: "Bimanual outer-sleeve stabilization paired with controlled axial sliding extraction." },
    { num: 22, name: "Carton Unpack", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/fancy/H04_child_safety__Dev.png", video: null, desc: "Holding spring-back carton flaps open while unpacking an interior target object." },
    { num: 23, name: "Bimanual Handover", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/crops/oblique_D25_bimanual.jpg", video: null, desc: "Mid-workspace left-to-right bimanual object transfer and coordinated re-grasp." },
    { num: 24, name: "Coaster Swap", arm: "dual", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/oblique_H15_detour.jpg", video: null, desc: "Simultaneous cross-reach swap of two objects across target coasters without collision." },
    { num: 25, name: "Laptop Stabilize Open", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/room_dev_wood.jpg", video: "assets/videos/d30_laptop.mp4", desc: "Stabilizing a laptop chassis base with one arm while smoothly lifting the hinged screen." },
    { num: 26, name: "Drawer Kit Packing", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/fancy/D3_spring_drawer__Dev.png", video: null, desc: "Coordinated dual-arm drawer stabilization and multi-item workshop kit packing." },
    { num: 27, name: "Pitcher Pour", arm: "dual", domain: "Bimanual Transport", layouts: 13, img: "assets/crops/oblique_D32_bimanual.jpg", video: "assets/videos/d32_pour.mp4", desc: "Bimanual receiving-cup stabilization paired with controlled pitcher pouring motion." },
    { num: 28, name: "Sweep into Dustpan", arm: "dual", domain: "Detour & Occlusion", layouts: 10, img: "assets/crops/oblique_D32_bimanual.jpg", video: null, desc: "Holding a dustpan flush against the tabletop while sweeping target debris inside." },
    { num: 29, name: "Dual-Bin Sorting", arm: "dual", domain: "Semantic Sorting", layouts: 7, img: "assets/fancy/H04_child_safety__G-Task.png", video: null, desc: "Concurrent bilateral sorting of workspace objects into left and right semantic bins." },
    { num: 30, name: "Long-Bar Reorient", arm: "dual", domain: "Bimanual Transport", layouts: 7, img: "assets/crops/oblique_D2_notebook.jpg", video: null, desc: "Coordinated dual-end grasping and long-bar orientation transfer across the workspace." }
  ]
};
