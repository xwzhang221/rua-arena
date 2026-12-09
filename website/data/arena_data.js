// RUA-Arena Structured Benchmark & Leaderboard Data
// Replace `null` cells in `leaderboard` once full 30-task multi-model sweeps complete;
// sorting, formatting, and delta calculations activate automatically.

window.RUA_DATA = {
  shiftDemos: [
    {
      id: "d3",
      label: "Spring Drawer Hold (Bimanual)",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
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
        Dev: "Canonical wood-desk workspace with red self-closing spring drawer and Dual ARX X5 arms.",
        Scene: "Moves the spring-drawer task into a sunlit living room with a new table surface, lighting, and backdrop.",
        Object: "Replaces the red drawer with an unseen teal metallic multi-drawer chest of different handle geometry.",
        Task: "Changes the physical mechanism and rule from a self-closing drawer to a yellow hinged toolbox lid.",
        Instruction: "Rewrites the task specification using held-out English paraphrases across three linguistic tiers.",
        Embodiment: "Swaps the robot hardware zero-shot from Dual ARX X5 to Dual I2RT YAM arms with different kinematics.",
        Compositional: "Activates all five shifts simultaneously: sunlit living room + hinged toolbox + Dual I2RT YAM + paraphrase."
      }
    },
    {
      id: "h01",
      label: "Lamp / Fan Articulation (Single-Arm)",
      armPair: "Franka Panda → UR5e + 2F-85",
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
        Dev: "Franka Panda aims an articulated desk lamp head onto an open book in the canonical wood-desk room.",
        Scene: "Transfers the workspace into a modern TV living room with altered lighting and table height.",
        Object: "Swaps the articulated desk lamp for a minimal white lamp with different link geometry and surface finish.",
        Task: "Changes the articulated mechanism from aiming a desk lamp to rotating a stand fan toward a target seat.",
        Instruction: "Evaluates held-out natural-language paraphrases without changing the physical workspace.",
        Embodiment: "Swaps the single-arm robot zero-shot from Franka Panda to UR5e with a Robotiq 2F-85 gripper.",
        Compositional: "Combines the TV living room, stand fan rule shift, paraphrased prompt, and UR5e + 2F-85 hardware."
      }
    },
    {
      id: "h04",
      label: "Child Safety Sorting (Single-Arm)",
      armPair: "Franka Panda → UR5e + 2F-85",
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
        Dev: "Franka Panda identifies child-unsafe items, places them inside a shipping carton, and closes the flaps.",
        Scene: "Relocates the sorting setup into a ribbed-wood office with distinct reflections and background clutter.",
        Object: "Replaces hazards, safe toys, and the container with disjoint 3D meshes and surface textures.",
        Task: "Switches from carton packing to dual-zone tray triage requiring spatial separation of hazard vs. safe groups.",
        Instruction: "Rephrases safety triage instructions across three held-out linguistic complexity tiers.",
        Embodiment: "Zero-shot hardware swap from Franka Panda to UR5e + Robotiq 2F-85 on the identical task.",
        Compositional: "All five shifts active together: ribbed-wood office + unseen items + dual-zone tray + UR5e + paraphrase."
      }
    },
    {
      id: "d23",
      label: "Double-Door Cabinet (Bimanual)",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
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
        Dev: "Dual ARX X5 arms open both hinged cabinet doors and retrieve the interior target item.",
        Scene: "Moves the cabinet task into a bright modern parlor with new illumination, flooring, and backdrop.",
        Object: "Substitutes unseen target items and novel surface finishes while preserving cabinet kinematics.",
        Task: "Inverts the goal rule from retrieving an interior item to packing an exterior object inside and closing doors.",
        Instruction: "Tests held-out natural-language paraphrases on the exact same physical cabinet layout.",
        Embodiment: "Swaps Dual ARX X5 arms zero-shot to Dual I2RT YAM arms without retraining or recalibration.",
        Compositional: "Simultaneously activates parlor room, unseen item, reverse pack rule, Dual I2RT YAM, and paraphrase."
      }
    }
  ],

  shiftAxes: [
    {
      id: "Dev",
      badge: "Dev",
      title: "In-Distribution Baseline",
      color: "#334155",
      vars: { scene: "Fixed (Wood Desk)", object: "Fixed (Dev Assets)", task: "Fixed (Dev Rule)", instr: "Fixed (Default)", emb: "Fixed (Dev Arm)" },
      changed: []
    },
    {
      id: "Scene",
      badge: "Scene",
      title: "Held-Out Indoor Rooms",
      color: "#2563EB",
      vars: { scene: "SHIFTED (4 OOD Rooms)", object: "Fixed (Dev Assets)", task: "Fixed (Dev Rule)", instr: "Fixed (Default)", emb: "Fixed (Dev Arm)" },
      changed: ["scene"]
    },
    {
      id: "Object",
      badge: "Object",
      title: "Unseen 3D Geometry & Materials",
      color: "#0F766E",
      vars: { scene: "Fixed (Wood Desk)", object: "SHIFTED (Unseen Meshes)", task: "Fixed (Dev Rule)", instr: "Fixed (Default)", emb: "Fixed (Dev Arm)" },
      changed: ["object"]
    },
    {
      id: "Task",
      badge: "Task",
      title: "Structural Goal & Rule Shift",
      color: "#C2410C",
      vars: { scene: "Fixed (Wood Desk)", object: "Fixed (Dev Assets)", task: "SHIFTED (Rule / Mechanism)", instr: "Fixed (Default)", emb: "Fixed (Dev Arm)" },
      changed: ["task"]
    },
    {
      id: "Instruction",
      badge: "Instruction",
      title: "Held-Out Language Paraphrases",
      color: "#7C3AED",
      vars: { scene: "Fixed (Wood Desk)", object: "Fixed (Dev Assets)", task: "Fixed (Dev Rule)", instr: "SHIFTED (3 Paraphrase Tiers)", emb: "Fixed (Dev Arm)" },
      changed: ["instr"]
    },
    {
      id: "Embodiment",
      badge: "Embodiment",
      title: "Zero-Shot Cross-Embodiment Swap",
      color: "#B45309",
      vars: { scene: "Fixed (Wood Desk)", object: "Fixed (Dev Assets)", task: "Fixed (Dev Rule)", instr: "Fixed (Default)", emb: "SHIFTED (UR5e / I2RT YAM)" },
      changed: ["emb"]
    },
    {
      id: "Compositional",
      badge: "Compositional",
      title: "All Five Shifts Simultaneously",
      color: "#B91C1C",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" },
      changed: ["scene", "object", "task", "instr", "emb"]
    }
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

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM lower bound", artifact: "None", perc: "Raw RGB", ref: "Baseline" },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory", perc: "RGB + Code", ref: "arXiv:2607.08448" },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy + helpers", perc: "RGB + Code", ref: "arXiv:2606.19980" },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "Shared RGB stack", ref: "arXiv:2607.00272" },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + lessons", perc: "RGB + Code", ref: "arXiv:2610.18867" },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skills", perc: "RGB + Code", ref: "arXiv:2610.12424" },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge", perc: "Shared RGB stack", ref: "arXiv:2611.33915" }
  ],

  // Pending full 30-task sweeps: null cells render cleanly as "—"
  leaderboard: {
    "neon": {
      label: "Gemini 4 Neon",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) sweep in progress",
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
    "gpt62": {
      label: "GPT-6.2-Extra",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) sweep queued",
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
    "luna": {
      label: "GPT-6-Luna",
      status: "Full 30-task × 7-split × 7-harness (1,470 isolated episodes) awaiting unified release",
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

  tasks: [
    { num: 1, name: "Lamp on Book", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/H01_lamp_on_book__G-All.png", desc: "Aim an articulated desk lamp head onto an open book (Task shift: rotate a stand fan toward a target seat)." },
    { num: 2, name: "Unfold Basket", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/crops/oblique_H03_unfold.jpg", desc: "Unfold collapsible basket walls and clear the unobstructed interior storage bay." },
    { num: 3, name: "Child Safety Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/fancy/H04_child_safety__G-Scene.png", desc: "Commonsense hazard triage into a carton and sequential flap closing (Task shift: dual-zone tray triage)." },
    { num: 4, name: "Laptop Workspace", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_dev_wood.jpg", desc: "Reposition and rotate an open laptop to clear the workspace while facing the user." },
    { num: 5, name: "Restore Goal Photo", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/oblique_H06_restore.jpg", desc: "Visual-difference 6D pose restoration against a front-view reference goal photo." },
    { num: 6, name: "Pencils by Card", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/crops/room_study.jpg", desc: "Color-card ordered object alignment (Task shift: ordered vertical block tower)." },
    { num: 7, name: "Shelf Book Insert", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_parlor.jpg", desc: "Precision upright book insertion into a narrow multi-bay bookshelf slot." },
    { num: 8, name: "Detour Board Push", arm: "single", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/oblique_H15_detour.jpg", desc: "Planar object pushing past obstacles (Task shift: navigating around a fragile detour barrier)." },
    { num: 9, name: "Unstack & Uncover", arm: "single", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/room_dev_living.jpg", desc: "Active-perception occlusion search, unstacking, and target relocation." },
    { num: 10, name: "Breadbox Storage", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/crops/oblique_H21_breadbox.jpg", desc: "Articulated hinged breadbox open → store or extract item → close sequence." },
    { num: 11, name: "Cutlery Alignment", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/crops/room_dining.jpg", desc: "Fine-motor 2D orientation alignment of utensils onto a structured placemat." },
    { num: 12, name: "Graduated Dish Stack", arm: "single", domain: "Spatial & Photo Align", layouts: 13, img: "assets/crops/room_kitchen.jpg", desc: "Concentric size-ordered dish stacking and plate transfer without tipping." },
    { num: 13, name: "Trash Bin Disposal", arm: "single", domain: "Semantic Sorting", layouts: 10, img: "assets/fancy/H04_child_safety__G-Obj.png", desc: "Articulated swing-lid trash bin opening and semantic item disposal." },
    { num: 14, name: "Multi-Drawer Sorting", arm: "single", domain: "Semantic Sorting", layouts: 7, img: "assets/fancy/D3_spring_drawer__G-Obj.png", desc: "Multi-tier drawer actuation and category-conditioned interior sorting." },
    { num: 15, name: "Toolbox Unlatch", arm: "single", domain: "Articulated Mechanisms", layouts: 7, img: "assets/crops/oblique_H28_toolbox.jpg", desc: "Sequential mechanical latch release followed by hinged toolbox lid opening." },
    { num: 16, name: "Notebook from Stack", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/oblique_D2_notebook.jpg", desc: "Compliant bimanual stabilization of an upper stack while extracting the bottom notebook." },
    { num: 17, name: "Spring Drawer Hold", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/fancy/D3_spring_drawer__G-All.png", desc: "Force-holding a self-closing spring drawer during item insertion (Task shift: hinged toolbox)." },
    { num: 18, name: "Double-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/D23_double_door_cabinet__G-Scene.png", desc: "Coordinated bimanual opening of double-door cabinet doors and interior item transfer." },
    { num: 19, name: "Sliding-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/fancy/D23_double_door_cabinet__Dev.png", desc: "Bimanual sliding-door cabinet actuation and coordinated target retrieval." },
    { num: 20, name: "Bimanual Tray Carry", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/crops/oblique_D25_bimanual.jpg", desc: "Synchronized dual-arm level transport of a loaded serving tray without spilling." },
    { num: 21, name: "Sleeve Slide Extract", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/oblique_D2_notebook.jpg", desc: "Bimanual outer-sleeve stabilization paired with controlled axial sliding extraction." },
    { num: 22, name: "Carton Unpack", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/fancy/H04_child_safety__Dev.png", desc: "Holding spring-back carton flaps open while unpacking an interior target object." },
    { num: 23, name: "Bimanual Handover", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/crops/oblique_D25_bimanual.jpg", desc: "Mid-workspace left-to-right bimanual object transfer and coordinated re-grasp." },
    { num: 24, name: "Coaster Swap", arm: "dual", domain: "Detour & Occlusion", layouts: 21, img: "assets/crops/oblique_H15_detour.jpg", desc: "Simultaneous cross-reach swap of two objects across target coasters without collision." },
    { num: 25, name: "Laptop Stabilize Open", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/crops/room_dev_wood.jpg", desc: "Stabilizing a laptop chassis base with one arm while smoothly lifting the hinged screen." },
    { num: 26, name: "Drawer Kit Packing", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/fancy/D3_spring_drawer__Dev.png", desc: "Coordinated dual-arm drawer stabilization and multi-item workshop kit packing." },
    { num: 27, name: "Pitcher Pour", arm: "dual", domain: "Bimanual Transport", layouts: 13, img: "assets/crops/oblique_D32_bimanual.jpg", desc: "Bimanual receiving-cup stabilization paired with controlled pitcher pouring motion." },
    { num: 28, name: "Sweep into Dustpan", arm: "dual", domain: "Detour & Occlusion", layouts: 10, img: "assets/crops/oblique_D32_bimanual.jpg", desc: "Holding a dustpan flush against the tabletop while sweeping target debris inside." },
    { num: 29, name: "Dual-Bin Sorting", arm: "dual", domain: "Semantic Sorting", layouts: 7, img: "assets/fancy/H04_child_safety__G-Task.png", desc: "Concurrent bilateral sorting of workspace objects into left and right semantic bins." },
    { num: 30, name: "Long-Bar Reorient", arm: "dual", domain: "Bimanual Transport", layouts: 7, img: "assets/crops/oblique_D2_notebook.jpg", desc: "Coordinated dual-end grasping and long-bar orientation transfer across the workspace." }
  ]
};
