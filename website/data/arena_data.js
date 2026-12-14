// RUA-Arena Structured Benchmark, Curated v5.9 Studio Media & Leaderboard Data
// Every video listed here is motion-audited (passing oracle check, smooth kinematics) and visually frame-verified.
// NOTE: All performance cells are intentionally `null` ("—") pending full multi-backbone sweeps.

window.RUA_DATA = {
  // Featured diverse hero reel — spans all 4 robot arms, 5 indoor rooms, and all 6 manipulation domains
  heroReel: [
    {
      id: "d25_tray",
      code: "D05 · Bimanual",
      title: "Bimanual Loaded Tray Carry",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      video: "assets/videos/d25_tray.mp4",
      poster: "assets/studio/shift__D25_bimanual_tray_carry__G-Scene.jpg",
      caption: "Synchronized dual-arm level transport carrying a mug and apple on a tray cleanly over a wooden tabletop divider onto the target mat."
    },
    {
      id: "h17_unstack",
      code: "S09 · Multi-Step",
      title: "Unstack & Uncover Hidden Target",
      domain: "Detour & Occlusion",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Sunlit Living Room",
      roomId: "dev_living",
      video: "assets/videos/h17_unstack.mp4",
      poster: "assets/studio/task__H17_unstack_uncover.jpg",
      caption: "Three-stage active-perception sequence: clear the mug to the side mat, lift the bridge cover off, and relocate the uncovered apple onto the green target."
    },
    {
      id: "h21_bread",
      code: "S10 · Articulated",
      title: "Hinged Breadbox Storage",
      domain: "Articulated Mechanisms",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Modern Kitchen",
      roomId: "parlor",
      video: "assets/videos/h21_bread.mp4",
      poster: "assets/studio/task__H21_breadbox_store.jpg",
      caption: "Open a hinged crimson breadbox lid on a brushed steel kitchen counter, store the apple inside, and close the lid cleanly."
    },
    {
      id: "d3_comp",
      code: "D02 · 5-in-1 Shift",
      title: "Compositional Toolbox Hold & Pack",
      domain: "Compliant Control",
      arm: "Dual I2RT YAM",
      armGroup: "dual",
      room: "Sunlit Living Room",
      roomId: "dev_living",
      video: "assets/videos/d3_comp.mp4",
      poster: "assets/studio/shift__D3_spring_drawer__G-All.jpg",
      caption: "Simultaneous 5-in-1 OOD transfer: Dual I2RT YAM arms hold a hinged toolbox lid open, pack the target item inside, and close cleanly in a held-out living room."
    },
    {
      id: "h23_dish",
      code: "S12 · Cross-Arm",
      title: "Graduated Dish & Mug Stack",
      domain: "Spatial & Photo Align",
      arm: "UR5e + 2F-85",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      video: "assets/videos/h23_dish.mp4",
      poster: "assets/studio/task__H23_graduated_dish_stack.jpg",
      caption: "Zero-shot UR5e + Robotiq 2F-85 deployment stacking a wooden block and enamel mug concentrically onto a bronze plate."
    },
    {
      id: "d32_pour",
      code: "D12 · Coordinated",
      title: "Bimanual Pitcher Pour",
      domain: "Bimanual Transport",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Executive Office",
      roomId: "rw_office",
      video: "assets/videos/d32_pour.mp4",
      poster: "assets/studio/task__D32_bimanual_pitcher_pour.jpg",
      caption: "Stabilizing a ceramic receiving bowl with the left arm while pouring smoothly from a pitcher and returning it to its coaster."
    }
  ],

  // Official 3-camera RGB-only agent observation stream (Front + Left Wrist + Right Wrist)
  multiviewVideo: {
    src: "assets/videos/d3_multiview.mp4",
    poster: "assets/studio/mv_front.jpg",
    title: "Synchronized Multi-View RGB Observation Stream",
    caption: "Exact pixels seen by every evaluated harness: one third-person overview camera paired with dorsal wrist cameras on each active arm (no depth maps or simulator ground truth)."
  },

  // 7 Photorealistic Indoor Environments (1280x720 v5.9 Isaac Sim RTX studio renders)
  rooms: [
    {
      id: "dev_wood",
      name: "Parquet Study",
      role: "Development Workspace",
      table: "Natural ash-oak desk · marble & bookcase",
      img: "assets/studio/room__dev_wood.jpg",
      desc: "Canonical development workspace used during Stage 1 practice, featuring warm herringbone parquet flooring, walnut shelving, and uniform studio lighting."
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
      table: "Brushed steel island · greenery & counters",
      img: "assets/studio/room__parlor.jpg",
      desc: "Counter-height brushed metallic bench facing an open residential kitchen island with potted plants, cabinetry, and metallic specular reflections."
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

  // 18 Curated, Motion-Audited Diverse Rollout Demos for the Scenes & Tasks Interactive Showcase
  showcaseDemos: [
    {
      id: "d3_comp",
      code: "D02",
      title: "Toolbox Hold & Pack (5-in-1 OOD)",
      arm: "Dual I2RT YAM",
      armGroup: "dual",
      room: "Sunlit Living Room",
      roomId: "dev_living",
      domain: "Compliant Control",
      video: "assets/videos/d3_comp.mp4",
      poster: "assets/studio/shift__D3_spring_drawer__G-All.jpg",
      desc: "Simultaneous room, container, rule, language, and Dual I2RT YAM swap: hold a hinged lid open while packing the target tool inside."
    },
    {
      id: "h17_unstack",
      code: "S09",
      title: "Unstack & Uncover Hidden Target",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Sunlit Living Room",
      roomId: "dev_living",
      domain: "Detour & Occlusion",
      video: "assets/videos/h17_unstack.mp4",
      poster: "assets/studio/task__H17_unstack_uncover.jpg",
      desc: "Multi-step active perception: move the top mug aside, remove the bridge cover, and place the hidden red apple onto the green mat."
    },
    {
      id: "d25_tray",
      code: "D05",
      title: "Bimanual Loaded Tray Carry",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      domain: "Bimanual Transport",
      video: "assets/videos/d25_tray.mp4",
      poster: "assets/studio/task__D25_bimanual_tray_carry.jpg",
      desc: "Coordinated dual-arm lifting and level transport of a tray loaded with an enamel mug and apple over a wooden barrier."
    },
    {
      id: "h21_bread",
      code: "S10",
      title: "Hinged Breadbox Storage",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Modern Kitchen",
      roomId: "parlor",
      domain: "Articulated Mechanisms",
      video: "assets/videos/h21_bread.mp4",
      poster: "assets/studio/task__H21_breadbox_store.jpg",
      desc: "Lift a hinged red breadbox cover, place the apple neatly inside on the brushed steel counter, and shut the lid cleanly."
    },
    {
      id: "h23_dish",
      code: "S12",
      title: "Graduated Dish & Mug Stack",
      arm: "UR5e + 2F-85",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Spatial & Photo Align",
      video: "assets/videos/h23_dish.mp4",
      poster: "assets/studio/task__H23_graduated_dish_stack.jpg",
      desc: "Cross-embodiment UR5e + Robotiq 2F-85 manipulation stacking a wooden block and rim-grasped enamel mug cleanly onto a plate."
    },
    {
      id: "d32_pour",
      code: "D12",
      title: "Bimanual Pitcher Pour",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Executive Office",
      roomId: "rw_office",
      domain: "Bimanual Transport",
      video: "assets/videos/d32_pour.mp4",
      poster: "assets/studio/task__D32_bimanual_pitcher_pour.jpg",
      desc: "Left arm stabilizes a ceramic bowl while the right arm tilts a pitcher cleanly to pour and returns it to its coaster."
    },
    {
      id: "d33_sweep",
      code: "D13",
      title: "Bimanual Sweep into Dustpan",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Detour & Occlusion",
      video: "assets/videos/d33_sweep.mp4",
      poster: "assets/studio/task__D33_bimanual_sweep_dustpan.jpg",
      desc: "Left arm holds a dustpan flush against the desk while the right arm wields a hand-broom to sweep scattered balls inside."
    },
    {
      id: "h22_cutlery",
      code: "S11",
      title: "Precision Cutlery Alignment",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Executive Office",
      roomId: "rw_office",
      domain: "Spatial & Photo Align",
      video: "assets/videos/h22_cutlery.mp4",
      poster: "assets/studio/task__H22_cutlery_align.jpg",
      desc: "Fine-motor orientation control aligning fork and knife cleanly onto structured placemats flanking a dinner plate."
    },
    {
      id: "d3_emb",
      code: "D02",
      title: "Spring Drawer Hold (Cross-Arm)",
      arm: "Dual I2RT YAM",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Compliant Control",
      video: "assets/videos/d3_emb.mp4",
      poster: "assets/studio/shift__D3_spring_drawer__G-Emb.jpg",
      desc: "Dual I2RT YAM arms force-hold a self-closing spring drawer open while inserting the target block and releasing cleanly."
    },
    {
      id: "h06_photo",
      code: "S05",
      title: "Restore Goal Photo (UR5e)",
      arm: "UR5e + 2F-85",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Spatial & Photo Align",
      video: "assets/videos/h06_photo.mp4",
      poster: "assets/studio/task__H06_restore_photo.jpg",
      desc: "Visual-difference 6D pose restoration on UR5e + Robotiq 2F-85 matching a tabletop arrangement to a front reference photo."
    },
    {
      id: "d28_hand",
      code: "D08",
      title: "Bimanual Mid-Air Handover",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Bimanual Transport",
      video: "assets/videos/d28_hand.mp4",
      poster: "assets/studio/task__D28_bimanual_handover.jpg",
      desc: "Left arm picks a marker and passes it mid-air to the right gripper for clean placement onto a brass dish."
    },
    {
      id: "h01_lamp",
      code: "S01",
      title: "Desk Lamp Articulation",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Sunlit Living Room",
      roomId: "dev_living",
      domain: "Articulated Mechanisms",
      video: "assets/videos/h01_lamp.mp4",
      poster: "assets/studio/shift__H01_lamp_on_book__G-Scene.jpg",
      desc: "Controlled revolute-joint manipulation aiming a modern desk lamp head precisely onto an open illustrated book."
    },
    {
      id: "h01_fan",
      code: "S01",
      title: "Stand Fan Reorientation (Task Shift)",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Articulated Mechanisms",
      video: "assets/videos/h01_fan.mp4",
      poster: "assets/studio/shift__H01_lamp_on_book__G-Task.jpg",
      desc: "Structural rule shift: instead of aiming a lamp head, rotate an articulated desktop fan assembly toward the target direction."
    },
    {
      id: "d35_bar",
      code: "D15",
      title: "Bimanual Board Reorient",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Bimanual Transport",
      video: "assets/videos/d35_bar.mp4",
      poster: "assets/studio/task__D35_bimanual_bar_reorient.jpg",
      desc: "Coordinated dual-end grasping rotating a large wooden cutting board 90 degrees onto its target zone without disturbing nearby items."
    },
    {
      id: "h07_pencils",
      code: "S06",
      title: "Color-Card Pencil Sorting",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Modern Kitchen",
      roomId: "parlor",
      domain: "Semantic Sorting",
      video: "assets/videos/h07_pencils.mp4",
      poster: "assets/studio/task__H07_pencils_by_card.jpg",
      desc: "High-precision micro-grasping sorting thin colored pencils onto a paper sheet in the exact order shown on a reference color card."
    },
    {
      id: "d29_swap",
      code: "D09",
      title: "Bimanual Coaster Swap",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Walnut Dining Room",
      roomId: "dining",
      domain: "Detour & Occlusion",
      video: "assets/videos/d29_swap.mp4",
      poster: "assets/studio/task__D29_bimanual_swap_coasters.jpg",
      desc: "Multi-step collision-free swap exchanging a yellow enamel mug and metallic pitcher between red and blue coasters."
    },
    {
      id: "d2_stack",
      code: "D01",
      title: "Extract Notebook from Stack",
      arm: "Dual ARX X5",
      armGroup: "dual",
      room: "Parquet Study",
      roomId: "dev_wood",
      domain: "Compliant Control",
      video: "assets/videos/d2_stack.mp4",
      poster: "assets/studio/task__D2_notebook_from_stack.jpg",
      desc: "Compliant force stabilization pinning the upper notebooks steady while sliding the bottom purple notebook free."
    },
    {
      id: "h28_toolbox",
      code: "S15",
      title: "Toolbox Unlatch & Pack",
      arm: "Franka Panda",
      armGroup: "single",
      room: "Walnut Dining Room",
      roomId: "dining",
      domain: "Articulated Mechanisms",
      video: "assets/videos/h28_toolbox.mp4",
      poster: "assets/studio/task__H28_toolbox_unlatch_open.jpg",
      desc: "Sequential latch release and lid opening on a hinged workshop toolbox followed by interior packing and lid closure."
    }
  ],

  paperFigures: [
    {
      id: "fig1",
      label: "Fig 1 · Paradigm Teaser",
      src: "assets/figures/fig1_teaser.png",
      caption: "RUA-Arena paradigm overview. (a) Prior benchmarks fix one wrapper to rank models, whereas RUA-Arena holds the base model fixed to evaluate competing adaptive harnesses through Development Practice → Read-Only Freeze Gate → Zero-Shot OOD Transfer. (b) Camera-locked NVIDIA Isaac Sim renders of Bimanual Tray Carry across Dev and five controlled distribution shifts culminating in simultaneous 5-in-1 compositional transfer."
    },
    {
      id: "fig2",
      label: "Fig 2 · Multi-Task Shift Matrix",
      src: "assets/figures/fig2_shifts_gallery.png",
      caption: "Controlled single-factor and compositional shifts across three distinct non-overlapping tasks (Unstack & Uncover, Double-Door Cabinet, and Lamp / Fan Articulation) rendered with locked camera perspectives across all six splits."
    },
    {
      id: "fig3",
      label: "Fig 3 · 30-Task Capability Wheel",
      src: "assets/figures/fig3_taxonomy.png",
      caption: "Complete 30-task manipulation suite in RUA-Arena: 15 single-arm tasks (S01–S15) and 15 bimanual tasks (D01–D15) organized across six manipulation domains."
    },
    {
      id: "fig4",
      label: "Fig 4 · Perception, Isolation & Robots",
      src: "assets/figures/fig4_protocol.png",
      caption: "RGB-only agent interface and process isolation architecture: synchronized third-person and wrist RGB streams, minimal 6-DoF tool API, read-only test boundary with zero privileged state or reward leakage, and the four physical robot embodiments."
    },
    {
      id: "fig5",
      label: "Fig 5 · Split Distribution & Indoor Rooms",
      src: "assets/figures/fig5_stats_rooms.png",
      caption: "Benchmark composition and scene diversity: 539 verified layouts balanced across seven controlled splits, per-task layout and 1,470-episode evaluation scale, and all eight photorealistic indoor rooms."
    }
  ],

  // Controlled 6-Axis Generalization Studio (100% camera-locked renders across every shift)
  shiftDemos: [
    {
      id: "d25",
      label: "Bimanual Tray Carry",
      badge: "Bimanual · Camera-Locked + Video",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      hasVideo: true,
      videos: {
        Dev: null,
        Scene: "assets/videos/d25_tray.mp4",
        Object: null,
        Task: null,
        Instruction: null,
        Embodiment: null,
        Compositional: null
      },
      images: {
        Dev: "assets/studio/shift__D25_bimanual_tray_carry__Dev.jpg",
        Scene: "assets/studio/shift__D25_bimanual_tray_carry__G-Scene.jpg",
        Object: "assets/studio/shift__D25_bimanual_tray_carry__G-Obj.jpg",
        Task: "assets/studio/shift__D25_bimanual_tray_carry__G-Task.jpg",
        Instruction: "assets/studio/shift__D25_bimanual_tray_carry__G-Instr.jpg",
        Embodiment: "assets/studio/shift__D25_bimanual_tray_carry__G-Emb.jpg",
        Compositional: "assets/studio/shift__D25_bimanual_tray_carry__G-All.jpg"
      },
      notes: {
        Dev: "Parquet study baseline: Dual ARX X5 carries a crimson serving tray loaded with a yellow enamel mug and red apple over a tabletop divider.",
        Scene: "Moves the identical loaded-tray task into a dark walnut dining room with shifted lighting, table curvature, and residential chairs.",
        Object: "Replaces the crimson tray and yellow mug with an unseen blue serving tray and white porcelain cup under identical physics.",
        Task: "Changes the transported object and grasp structure from an open serving tray to a lidded pink Dutch-oven pot.",
        Instruction: "Evaluates held-out English paraphrases across three linguistic complexity tiers while keeping the workspace fixed.",
        Embodiment: "Swaps Dual ARX X5 arms zero-shot to Dual I2RT YAM manipulators with distinct link kinematics and wrist offsets.",
        Compositional: "All five shifts together: walnut dining room, floral enamel pot rule shift, paraphrased prompt, and Dual I2RT YAM hardware."
      }
    },
    {
      id: "h17",
      label: "Unstack & Uncover",
      badge: "Single-Arm · Camera-Locked + Video",
      armPair: "Franka Panda → UR5e + 2F-85",
      hasVideo: true,
      videos: {
        Dev: null,
        Scene: "assets/videos/h17_unstack.mp4",
        Object: null,
        Task: null,
        Instruction: null,
        Embodiment: null,
        Compositional: null
      },
      images: {
        Dev: "assets/studio/shift__H17_unstack_uncover__Dev.jpg",
        Scene: "assets/studio/shift__H17_unstack_uncover__G-Scene.jpg",
        Object: "assets/studio/shift__H17_unstack_uncover__G-Obj.jpg",
        Task: "assets/studio/shift__H17_unstack_uncover__G-Task.jpg",
        Instruction: "assets/studio/shift__H17_unstack_uncover__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H17_unstack_uncover__G-Emb.jpg",
        Compositional: "assets/studio/shift__H17_unstack_uncover__G-All.jpg"
      },
      notes: {
        Dev: "Franka Panda clears the top mug, lifts the wooden bridge cover, and moves the hidden apple onto the green mat in the parquet study.",
        Scene: "Relocates the active-perception stack onto a matte white table inside a bright sunlit living room.",
        Object: "Substitutes unseen target objects and novel mug/cover geometries while preserving the three-stage occlusion structure.",
        Task: "Shifts the multi-step clearing order and target placement rule beneath the occluding cover.",
        Instruction: "Rephrases the multi-step occlusion specification using held-out natural-language descriptions.",
        Embodiment: "Swaps Franka Panda zero-shot to a 6-DoF UR5e arm fitted with an adaptive Robotiq 2F-85 gripper.",
        Compositional: "Activates all five shifts simultaneously: sunlit living room, unseen items, revised rule, UR5e + 2F-85 arm, and paraphrase."
      }
    },
    {
      id: "d23",
      label: "Double-Door Cabinet",
      badge: "Bimanual · Camera-Locked",
      armPair: "Dual ARX X5 → Dual I2RT YAM",
      hasVideo: false,
      videos: {},
      images: {
        Dev: "assets/studio/shift__D23_double_door_cabinet__Dev.jpg",
        Scene: "assets/studio/shift__D23_double_door_cabinet__G-Scene.jpg",
        Object: "assets/studio/shift__D23_double_door_cabinet__G-Obj.jpg",
        Task: "assets/studio/shift__D23_double_door_cabinet__G-Task.jpg",
        Instruction: "assets/studio/shift__D23_double_door_cabinet__G-Instr.jpg",
        Embodiment: "assets/studio/shift__D23_double_door_cabinet__G-Emb.jpg",
        Compositional: "assets/studio/shift__D23_double_door_cabinet__G-All.jpg"
      },
      notes: {
        Dev: "Dual ARX X5 arms open both hinged cabinet doors and retrieve the interior target item in the parquet study.",
        Scene: "Transfers the cabinet onto a brushed steel counter in a bright modern kitchen with indoor greenery.",
        Object: "Substitutes unseen target objects and novel materials while keeping cabinet kinematics fixed.",
        Task: "Inverts the task rule from retrieving an interior item to packing an exterior object inside and closing doors.",
        Instruction: "Tests held-out natural-language paraphrases on the identical physical cabinet configuration.",
        Embodiment: "Swaps Dual ARX X5 arms zero-shot to Dual I2RT YAM arms without retraining or recalibration.",
        Compositional: "Simultaneously combines modern kitchen, unseen object, reverse pack rule, Dual I2RT YAM, and paraphrase."
      }
    },
    {
      id: "h01",
      label: "Lamp / Fan Articulation",
      badge: "Single-Arm · Camera-Locked + Video",
      armPair: "Franka Panda → UR5e + 2F-85",
      hasVideo: true,
      videos: {
        Dev: null,
        Scene: "assets/videos/h01_lamp.mp4",
        Object: null,
        Task: "assets/videos/h01_fan.mp4",
        Instruction: null,
        Embodiment: "assets/videos/h01_ur5e.mp4",
        Compositional: null
      },
      images: {
        Dev: "assets/studio/shift__H01_lamp_on_book__Dev.jpg",
        Scene: "assets/studio/shift__H01_lamp_on_book__G-Scene.jpg",
        Object: "assets/studio/shift__H01_lamp_on_book__G-Obj.jpg",
        Task: "assets/studio/shift__H01_lamp_on_book__G-Task.jpg",
        Instruction: "assets/studio/shift__H01_lamp_on_book__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H01_lamp_on_book__G-Emb.jpg",
        Compositional: "assets/studio/shift__H01_lamp_on_book__G-All.jpg"
      },
      notes: {
        Dev: "Franka Panda aims an articulated desk lamp head onto an open book in the parquet study workspace.",
        Scene: "Moves the task into a sunlit living room with new illumination, sofa seating, and a matte white table.",
        Object: "Swaps the desk lamp for an unseen minimal white lamp with distinct link geometry and surface finish.",
        Task: "Shifts the articulated target from aiming a desk lamp to rotating a stand fan toward the target direction.",
        Instruction: "Evaluates held-out natural-language paraphrases while keeping the physical workspace unchanged.",
        Embodiment: "Zero-shot single-arm hardware swap from Franka Panda to UR5e equipped with a Robotiq 2F-85 gripper.",
        Compositional: "Combines living room, stand fan rule shift, paraphrased specification, and UR5e + 2F-85 hardware."
      }
    },
    {
      id: "h21",
      label: "Hinged Breadbox",
      badge: "Single-Arm · Camera-Locked + Video",
      armPair: "Franka Panda → UR5e + 2F-85",
      hasVideo: true,
      videos: {
        Dev: null,
        Scene: "assets/videos/h21_bread.mp4",
        Object: null,
        Task: null,
        Instruction: null,
        Embodiment: null,
        Compositional: null
      },
      images: {
        Dev: "assets/studio/shift__H21_breadbox_store__Dev.jpg",
        Scene: "assets/studio/shift__H21_breadbox_store__G-Scene.jpg",
        Object: "assets/studio/shift__H21_breadbox_store__G-Obj.jpg",
        Task: "assets/studio/shift__H21_breadbox_store__G-Task.jpg",
        Instruction: "assets/studio/shift__H21_breadbox_store__G-Instr.jpg",
        Embodiment: "assets/studio/shift__H21_breadbox_store__G-Emb.jpg",
        Compositional: "assets/studio/shift__H21_breadbox_store__G-All.jpg"
      },
      notes: {
        Dev: "Franka Panda lifts a hinged red breadbox lid, stores the apple inside, and closes the lid cleanly in the study.",
        Scene: "Relocates the breadbox onto a brushed steel counter inside a bright modern kitchen.",
        Object: "Replaces the red breadbox and fruit with unseen container and object meshes under identical hinge kinematics.",
        Task: "Inverts the goal from storing an exterior item inside to opening and retrieving an interior item out.",
        Instruction: "Rephrases the hinged storage instruction using held-out natural-language tiers.",
        Embodiment: "Zero-shot single-arm transfer from Franka Panda to UR5e + Robotiq 2F-85.",
        Compositional: "Combines modern kitchen, unseen geometry, inverted rule, UR5e + 2F-85 arm, and paraphrase."
      }
    }
  ],

  shiftAxes: [
    { id: "Dev", index: "00", badge: "Dev", title: "In-Distribution Baseline", layouts: 81, color: "#4A4139",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "Dev Arm" }, changed: [] },
    { id: "Scene", index: "01", badge: "Scene", title: "Held-Out Indoor Rooms", layouts: 74, color: "#2B6395",
      vars: { scene: "OOD Rooms", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "Dev Arm" }, changed: ["scene"] },
    { id: "Object", index: "02", badge: "Object", title: "Unseen 3D Geometry & Materials", layouts: 74, color: "#3E917A",
      vars: { scene: "Parquet Study", object: "Unseen 3D", task: "Dev Rule", instr: "Default", emb: "Dev Arm" }, changed: ["object"] },
    { id: "Task", index: "03", badge: "Task", title: "Structural Goal & Rule Shift", layouts: 74, color: "#B75C2C",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Rule Shift", instr: "Default", emb: "Dev Arm" }, changed: ["task"] },
    { id: "Instruction", index: "04", badge: "Instruction", title: "Held-Out Language Paraphrases", layouts: 81, color: "#745B94",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "3 Tiers", emb: "Dev Arm" }, changed: ["instr"] },
    { id: "Embodiment", index: "05", badge: "Embodiment", title: "Zero-Shot Cross-Embodiment Swap", layouts: 81, color: "#964E1C",
      vars: { scene: "Parquet Study", object: "Dev Assets", task: "Dev Rule", instr: "Default", emb: "UR5e / YAM" }, changed: ["emb"] },
    { id: "Compositional", index: "06", badge: "Compositional", title: "All Five Shifts Simultaneously", layouts: 74, color: "#A23B3B",
      vars: { scene: "SHIFTED", object: "SHIFTED", task: "SHIFTED", instr: "SHIFTED", emb: "SHIFTED" }, changed: ["scene", "object", "task", "instr", "emb"] }
  ],

  harnesses: [
    { id: "zero_shot", name: "Pure VLM Zero-Shot", mech: "Stateless VLM lower bound", artifact: "None (stateless)", perc: "Raw RGB", ref: "Baseline",
      practiceBehavior: "Skips development evolution completely; serves as the stateless zero-shot control baseline.",
      transferBehavior: "Generates direct closed-loop actions from multi-view RGB images with zero persisted memory or skills." },
    { id: "rpent", name: "RPent", mech: "Memory-guided primitive retry", artifact: "Episodic memory bank", perc: "RGB + Code", ref: "arXiv:2607.08448",
      practiceBehavior: "Logs trial outcomes and failure corrections into episodic memory to steer manipulation primitives.",
      transferBehavior: "Retrieves frozen episodic lessons read-only to guide zero-shot primitive selection on unseen shifts." },
    { id: "enpire", name: "ENPIRE", mech: "Regression-gated policy loop", artifact: "Policy scripts + helpers", perc: "RGB + Code", ref: "arXiv:2606.19980",
      practiceBehavior: "Iteratively patches executable control policies on Dev and accepts edits only when regression checks improve.",
      transferBehavior: "Deploys the frozen best-performing policy and helper modules autonomously without test-time grading." },
    { id: "aspire", name: "ASPIRE", mech: "Verified programmatic skill discovery", artifact: "Modular skill library", perc: "Shared RGB stack", ref: "arXiv:2607.00272",
      practiceBehavior: "Synthesizes, tests, and verifies reusable Python manipulation skills over the shared RGB perception stack.",
      transferBehavior: "Composes frozen verified skills zero-shot to handle novel rooms, unseen geometries, and swapped arms." },
    { id: "embodiedevo", name: "EmbodiedEvo", mech: "Dual-system coding evolution", artifact: "Skills + failure lessons", perc: "RGB + Code", ref: "arXiv:2610.18867",
      practiceBehavior: "Pairs fast code execution with reflective failure distillation into separate skill modules and text lessons.",
      transferBehavior: "Consults frozen skills and distilled lessons read-only to adapt code synthesis to OOD layouts." },
    { id: "roborsi", name: "RoboRSI", mech: "Top-down multi-agent skill refinement", artifact: "Hierarchical skill tree", perc: "RGB + Code", ref: "arXiv:2610.12424",
      practiceBehavior: "Decomposes tasks top-down via specialized planner and coder roles, refining atomic and composite skills.",
      transferBehavior: "Executes the frozen hierarchical skill tree autonomously across shifted physical rules and embodiments." },
    { id: "seek", name: "SEEK", mech: "Structured execution knowledge", artifact: "Structured knowledge base", perc: "Shared RGB stack", ref: "arXiv:2611.33915",
      practiceBehavior: "Extracts structured physical priors, grasp heuristics, and precondition rules from development rollouts.",
      transferBehavior: "Conditions zero-shot closed-loop control on the frozen execution-knowledge base under strict isolation." }
  ],

  embodiments: [
    { name: "Franka Panda", role: "Dev · Single-Arm", layouts: 191, dof: "7-DoF + Parallel Jaw", img: "assets/studio/emb__franka.jpg", color: "#3E917A" },
    { name: "UR5e + Robotiq 2F-85", role: "OOD · Single-Arm", layouts: 77, dof: "6-DoF + Adaptive 2F-85", img: "assets/studio/emb__ur5e.jpg", color: "#2B6395" },
    { name: "Dual ARX X5", role: "Dev · Bimanual", layouts: 193, dof: "Dual 6-DoF Compliant", img: "assets/studio/emb__x5.jpg", color: "#964E1C" },
    { name: "Dual I2RT YAM", role: "OOD · Bimanual", layouts: 78, dof: "Dual 6-DoF Industrial", img: "assets/studio/emb__yam.jpg", color: "#B75C2C" }
  ],

  stats: {
    domains: [
      { name: "Articulated Mechanisms", count: 6, color: "#964E1C" },
      { name: "Compliant & Force Control", count: 5, color: "#B75C2C" },
      { name: "Bimanual Transport", count: 5, color: "#3E917A" },
      { name: "Semantic Sorting", count: 5, color: "#2B6395" },
      { name: "Spatial & Photo Align", count: 5, color: "#587DA1" },
      { name: "Detour & Occlusion", count: 4, color: "#745B94" }
    ],
    splits: [
      { label: "Dev", single: 40, dual: 41 },
      { label: "Scene", single: 37, dual: 37 },
      { label: "Object", single: 37, dual: 37 },
      { label: "Task", single: 37, dual: 37 },
      { label: "Instr.", single: 40, dual: 41 },
      { label: "Emb.", single: 40, dual: 41 },
      { label: "Comp.", single: 37, dual: 37 }
    ]
  },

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
    gpt62: {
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
    luna: {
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

  // ALL 30 TASKS — EVERY TASK HAS ITS OWN UNIQUE 1280x720 CLEAN v5.9 STUDIO PHOTO + CURATED VIDEO WHERE AUDITED
  tasks: [
    { num: 1, code: "S01", name: "Lamp on Book", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H01_lamp_on_book.jpg", video: "assets/videos/h01_lamp.mp4", desc: "Aim an articulated desk lamp head onto an open book (Task shift: rotate a stand fan toward a target seat)." },
    { num: 2, code: "S02", name: "Unfold Basket", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H03_unfold_basket.jpg", video: null, desc: "Unfold collapsible basket walls and clear the unobstructed interior storage bay." },
    { num: 3, code: "S03", name: "Child Safety Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H04_child_safety.jpg", video: null, desc: "Commonsense hazard triage into a carton and sequential flap closing (Task shift: dual-zone tray triage)." },
    { num: 4, code: "S04", name: "Laptop Workspace", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H05_laptop_space.jpg", video: null, desc: "Reposition and rotate an open laptop to clear the workspace while facing the user." },
    { num: 5, code: "S05", name: "Restore Goal Photo", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H06_restore_photo.jpg", video: "assets/videos/h06_photo.mp4", desc: "Visual-difference 6D pose restoration against a front-view reference goal photo." },
    { num: 6, code: "S06", name: "Pencils by Card", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H07_pencils_by_card.jpg", video: "assets/videos/h07_pencils.mp4", desc: "Color-card ordered object alignment (Task shift: ordered vertical block tower)." },
    { num: 7, code: "S07", name: "Shelf Book Insert", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H11_shelf_book_insert.jpg", video: null, desc: "Precision upright book insertion into a narrow multi-bay bookshelf slot." },
    { num: 8, code: "S08", name: "Detour Board Push", arm: "single", domain: "Detour & Occlusion", layouts: 7, img: "assets/studio/task__H15_detour_board_push.jpg", video: null, desc: "Planar object pushing past obstacles (Task shift: navigating around a fragile detour barrier)." },
    { num: 9, code: "S09", name: "Unstack & Uncover", arm: "single", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__H17_unstack_uncover.jpg", video: "assets/videos/h17_unstack.mp4", desc: "Active-perception occlusion search, unstacking, and target relocation." },
    { num: 10, code: "S10", name: "Breadbox Storage", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H21_breadbox_store.jpg", video: "assets/videos/h21_bread.mp4", desc: "Articulated hinged breadbox open → store or extract item → close sequence." },
    { num: 11, code: "S11", name: "Cutlery Alignment", arm: "single", domain: "Spatial & Photo Align", layouts: 21, img: "assets/studio/task__H22_cutlery_align.jpg", video: "assets/videos/h22_cutlery.mp4", desc: "Fine-motor 2D orientation alignment of utensils onto a structured placemat." },
    { num: 12, code: "S12", name: "Graduated Dish Stack", arm: "single", domain: "Spatial & Photo Align", layouts: 10, img: "assets/studio/task__H23_graduated_dish_stack.jpg", video: "assets/videos/h23_dish.mp4", desc: "Concentric size-ordered dish stacking and plate transfer without tipping." },
    { num: 13, code: "S13", name: "Trash Bin Disposal", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H26_trash_bin_dispose.jpg", video: null, desc: "Articulated swing-lid trash bin opening and semantic item disposal." },
    { num: 14, code: "S14", name: "Multi-Drawer Sorting", arm: "single", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__H27_multi_drawer_sort.jpg", video: null, desc: "Multi-tier drawer actuation and category-conditioned interior sorting." },
    { num: 15, code: "S15", name: "Toolbox Unlatch", arm: "single", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__H28_toolbox_unlatch_open.jpg", video: "assets/videos/h28_toolbox.mp4", desc: "Sequential mechanical latch release followed by hinged toolbox lid opening." },
    { num: 16, code: "D01", name: "Notebook from Stack", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D2_notebook_from_stack.jpg", video: "assets/videos/d2_stack.mp4", desc: "Compliant bimanual stabilization of an upper stack while extracting the bottom notebook." },
    { num: 17, code: "D02", name: "Spring Drawer Hold", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D3_spring_drawer.jpg", video: "assets/videos/d3_emb.mp4", desc: "Force-holding a self-closing spring drawer during item insertion (Task shift: hinged toolbox)." },
    { num: 18, code: "D03", name: "Double-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D23_double_door_cabinet.jpg", video: null, desc: "Coordinated bimanual opening of double-door cabinet doors and interior item transfer." },
    { num: 19, code: "D04", name: "Sliding-Door Cabinet", arm: "dual", domain: "Articulated Mechanisms", layouts: 21, img: "assets/studio/task__D24_sliding_door_cabinet.jpg", video: null, desc: "Bimanual sliding-door cabinet actuation and coordinated target retrieval." },
    { num: 20, code: "D05", name: "Bimanual Tray Carry", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D25_bimanual_tray_carry.jpg", video: "assets/videos/d25_tray.mp4", desc: "Synchronized dual-arm level transport of a loaded serving tray without spilling." },
    { num: 21, code: "D06", name: "Sleeve Slide Extract", arm: "dual", domain: "Compliant & Force Control", layouts: 13, img: "assets/studio/task__D26_bimanual_sleeve_slide.jpg", video: null, desc: "Bimanual outer-sleeve stabilization paired with controlled axial sliding extraction." },
    { num: 22, code: "D07", name: "Carton Unpack", arm: "dual", domain: "Bimanual Transport", layouts: 7, img: "assets/studio/task__D27_bimanual_carton_unpack.jpg", video: null, desc: "Holding spring-back carton flaps open while unpacking an interior target object." },
    { num: 23, code: "D08", name: "Bimanual Handover", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D28_bimanual_handover.jpg", video: "assets/videos/d28_hand.mp4", desc: "Mid-workspace left-to-right bimanual object transfer and coordinated re-grasp." },
    { num: 24, code: "D09", name: "Coaster Swap", arm: "dual", domain: "Detour & Occlusion", layouts: 21, img: "assets/studio/task__D29_bimanual_swap_coasters.jpg", video: "assets/videos/d29_swap.mp4", desc: "Simultaneous cross-reach swap of two objects across target coasters without collision." },
    { num: 25, code: "D10", name: "Laptop Stabilize Open", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D30_laptop_stabilize_open.jpg", video: null, desc: "Stabilizing a laptop chassis base with one arm while smoothly lifting the hinged screen." },
    { num: 26, code: "D11", name: "Drawer Kit Packing", arm: "dual", domain: "Compliant & Force Control", layouts: 21, img: "assets/studio/task__D31_drawer_kit_bimanual.jpg", video: null, desc: "Coordinated dual-arm drawer stabilization and multi-item workshop kit packing." },
    { num: 27, code: "D12", name: "Pitcher Pour", arm: "dual", domain: "Bimanual Transport", layouts: 10, img: "assets/studio/task__D32_bimanual_pitcher_pour.jpg", video: "assets/videos/d32_pour.mp4", desc: "Bimanual receiving-cup stabilization paired with controlled pitcher pouring motion." },
    { num: 28, code: "D13", name: "Sweep into Dustpan", arm: "dual", domain: "Detour & Occlusion", layouts: 10, img: "assets/studio/task__D33_bimanual_sweep_dustpan.jpg", video: "assets/videos/d33_sweep.mp4", desc: "Holding a dustpan flush against the tabletop while sweeping target debris inside." },
    { num: 29, code: "D14", name: "Dual-Bin Sorting", arm: "dual", domain: "Semantic Sorting", layouts: 21, img: "assets/studio/task__D34_bimanual_dual_sort.jpg", video: null, desc: "Concurrent bilateral sorting of workspace objects into left and right semantic bins." },
    { num: 30, code: "D15", name: "Long-Bar Reorient", arm: "dual", domain: "Bimanual Transport", layouts: 21, img: "assets/studio/task__D35_bimanual_bar_reorient.jpg", video: "assets/videos/d35_bar.mp4", desc: "Coordinated dual-end grasping and long-bar orientation transfer across the workspace." }
  ]
};
