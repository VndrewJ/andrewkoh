import { longDesc } from "./longDesc";

export const projects = [
  {
    id: 1,
    title: "[IN PROGRESS] Continuation of V-Eureka in Sim2Real",
    year: 2027,
    category: "Software, Robotics, AI",
    description: "Bridging the sim2real in reinforcement learning for robotic manipulation.",
    longDesc: longDesc.V_EUREKA_SIM2REAL,
    tags: ["sim2real","Reinforcement Learning", "VLM"],
    techStack: [
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/midi-media-controller" },
    ],
    image: "", 
    folder: "midi-ctrlr",
    media: [
    ]
  },
  {
    id: 2,
    title: "V-Eureka: Vision-Language Models as Visual Critics for AutomatedReward Evolution",
    year: 2026,
    category: "Software, Robotics, AI",
    description: "A novel approach to integration of vision-language models into automated reward evolution for reinforcement learning in robotic manipulation.",
    longDesc: longDesc.V_EUREKA,
    tags: ["Reinforcement Learning", "VLM", "Simulation"],
    techStack: [
      { label: "Tools and Frameworks", items: ['Isaac Lab', 'OpenCV']},
      { label: "LLM/VLM Models", items: ['Gemini-3.6 Flash', 'Qwen3']},
    ],
    links: [
      { name: "V-Eureka Paper", type: "pdf", url: "" },
      { name: "Github", type: "github", url: "https://github.com/UoA-CARES/ARD" },
      { name: "Eureka Paper", type: "pdf", url: "https://arxiv.org/abs/2310.12931" },
    ],
    image: "/thumbnails/v-eureka.png", 
    folder: "v-eureka",
    media: [
      { type: 'image', url: 'full-view.png', caption: 'Full view of the simulation environment, showing the robot arm and the object to be manipulated.' },
      { type: 'image', url: 'V-Eureka Flow.png', caption: 'Flow diagram of the V-Eureka framework, showing integration into the base Eureka loop and what was changed.' },
      { type: 'video', url: 'hand.webm', caption: 'Demo of the hand manipulation task.' },
      { type: 'video', url: 'locomotion.webm', caption: 'Demo of the locomotion task.' },
      { type: 'video', url: 'https://drive.google.com/file/d/11WqB72GRJNP4dwtUhSbrzIbKwpJnXSOh/preview', caption: 'Hand performance for each visual sore' },
    ]
  },
  {
    id: 3,
    title: "BLE-MIDI Controller",
    year: 2026,
    category: "Embedded",
    description: "A bluetooth low energy midi controller built for real-time responsiveness",
    longDesc: longDesc.MIDI_CTRL,
    tags: ["ESP32", "C++", "RTOS"],
    techStack: [
      { label: "Hardware", items: ['ESP32 WROOM']},
      { label: "Protocols", items: ['BLE', 'MIDI']},
      { label: "Tools and Frameworks", items: ['FreeRTOS', 'ESP-IDF', 'Unity'] },
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/midi-media-controller" },
    ],
    image: "/thumbnails/midi-ctrlr.jpeg", 
    folder: "midi-ctrlr",
    media: [
      { type: 'video', url: 'live_demo.webm', caption: 'Live demo of the modulation function' },
      { type: 'video', url: 'modulation.webm', caption: 'Modulation function test' },
      { type: 'video', url: 'mute.webm', caption: 'Mute function test' },
    ]
  },
  {
    id : 4,
    title: "Telemetry Oximeter Platform",
    year: 2025,
    category: "Software",
    description: "A telemetry platform for pulse oximeters, enabling remote monitoring of patient vitals.",
    longDesc: longDesc.TELE_OXI,
    tags: ["Full-Stack Development", "IoT"],
    techStack: [
      { label: "Tools and Frameworks", items: ['React', 'Flask', 'Supabase (PostgreSQL)']},
      { label: "Connectivity", items: ['BLE (Bleak)', 'REST API', 'Websockets']},
      { label: "Database", items: ['Supabase', 'PostgreSQL']},
      { label: "Security", items: ['Session Based Authentication']},
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/tele-oximeter"},
    ],
    image: "/thumbnails/teleoximeter.jpg",
    folder: "tele-oximeter",
    media: [
      { type: 'image', url: 'flowchart.jpg', caption: 'Flowchart of the system architecture and data flow' },
      { type: 'image', url: 'Home.jpg', caption: 'Home page of web app, asking for session key a desired session.'},
      { type: 'image', url: 'session.jpg', caption: 'Last 50 data entries for a sample session, updated live.' },
      { type: 'image', url: 'tables.jpg', caption: 'SpO and Pulse Tables, updated live.'}
    ]
  },
  {
    id: 5,
    title: "6D Pose Estimation for Autonomous Assembly Robot",
    year: 2024,
    category: "Robotics, Software",
    description: "A computer vision system for estimating the 6D pose of novel objects, designed for use in an autonomous assembly robot.",
    longDesc: longDesc.POSE_EST,
    tags: ["ROS", "Machine Learning", "Computer Vision"],
    techStack: [
      { label: "Hardware", items: ['UR5e Robotic Arm', 'Intel RealSense Depth Camera']},
      { label: "Tools and Frameworks", items: ['ROS', 'PCL', 'Gazebo']},
      { label: "Techniques", items: ['K-Nearest Neighbors', 'Viewpoint Feature Histrogram']},  
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/6d-pose-estimation" },
      { name: "Report", type: "pdf", url: "https://drive.google.com/file/d/1TOYAe5IlYYsCwVjIqnhcCii-3ZjSws0S/view?usp=sharing"}
    ],
    image: "/thumbnails/pose-est.jpg",
    folder: "pose-est",
    media: [
      { type: 'image', url: '4.png', caption: 'Point Cloud render of the test object with calculated centroid' },
      { type: 'image', url: 'depth_cam1.jpg', caption: 'RViz simulation of UR5e with depth camera attachment' },
      { type: 'image', url: 'test-accuracy.jpg', caption: 'Visualization of test accuracy, showing predicted vs actual pose' },
      { type: 'image', url: 'active_percep_change.png', caption: 'Comparison of the change in position between VFH Pose Estimation and forward kinematics in the x and y axes.'},
      { type: 'video', url: 'IMG_5574.mp4', caption: 'Demo of robot moving the object'},
    ]
  },
  {
    id: 6,
    title: "Anthropomorphic Underactuated Robotic Gripper",
    year: 2024,
    category: "Robotics, Mechanical",
    description: "A robotic gripper designed to mimic the human hand's dexterity using a singular actuator.",
    longDesc: longDesc.ROBOT_HAND,
    tags: ["CAD", "Mechanical Design", "Rapid Prototyping"],
    techStack: [
      { label: "Hardware", items: ['Dynamixel MMX-64AR', '3D Printed Components']},
      { label: "Tools", items: ['Bare Hands', 'Onshape']},
      { label: "Techniques", items: ['Wipple Tree Mechanism', 'Tendon Driven Actuation', 'Rubber Mold Casting']},
    ],
    links: [
      { name: "Report", type: 'pdf', url: "https://drive.google.com/file/d/1-s0Xuaub8Gksa2h-Hfhu7nA4Bs0FA6i4/view?usp=sharing" },
    ],
    image: "thumbnails/gripper.jpg",
    folder: "gripper",
    media: [
      { type: 'image', url: 'exploded.png', caption: 'Exploded view of the gripper design' },
      { type: 'image', url: 'finger.jpg', caption: 'Phalange design ' },
      { type: 'image', url: 'finger-section.JPG', caption: 'Sectional view of the tendon actuation mechanism' },
      { type: 'image', url: 'tests.jpg', caption: 'Tests of the gripper on various objects'},
      { type: 'video', url: 'bottle.mp4', caption: 'Demo of the gripper picking up a 2.5L bottle' },
      { type: 'video', url: 'chain.mp4', caption: 'Demo of the gripper picking up a bundle of chain without chain hanging' },
    ]
  },
  {
    id : 7,
    title: "Autonomous Fire Fighting Robot",
    year: 2024,
    category: "Embedded, Robotics",
    description: "A robot that autonomously navigates an obstacle course and extinguishes a candle flame.",
    longDesc: longDesc.FIRE_FIGHTING,
    tags: ["AVR RISC", "C", "Control Systems"],
    techStack:[
      { label: "Hardware", items: ['ATMega328p', 'IR Sensor', 'Ultrasonic', 'Servo Motors']},
      { label: "Techniques", items: ['Behavioral Control', 'Sensor Fusion', 'PID Control', 'Kalman Filter']},
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/eoxe316/706project2"},
      { name: "PDF Report", type: "pdf", url: "https://drive.google.com/file/d/1yipn0b2hiPKgmFebplIBglRYtJxicD4i/view?usp=sharing" },
    ],
    image: "/thumbnails/fire-fighting.JPG",
    folder: "fire-fighting",
    media: [
      { type: 'image', url: 'robot.jpg', caption: 'Diagram of the robot' },
      { type: 'image', url: 'behavioural_control.jpg', caption: 'Behavioral control flowchart' },
      { type: 'video', url: 'https://drive.google.com/file/d/1se8JHMc2rX0TvxJ35W6HB9mnOjxKGPHz/preview', caption: 'Live demo of the robot' },
    ]
  },
  {
    id : 8,
    title: "Reinforcement Learning for Pokemon Red",
    year: 2024,
    category: "Software, Machine Learning",
    description: "A reinforcement learning agent trained to play Pokemon Red using various policies and custom reward functions.",
    longDesc: longDesc.AI_POKEMON,
    tags: ["Reinforcement Learning", "Python"],
    techStack: [
      { label: "Tools and Frameworks", items: ['OpenAI Gym', 'PyBoy', 'Stable Baselines3']},
      { label: "Policies", items: ['PPO', 'TD3', 'SAC', 'LAPSAC']},
      { label: "Techniques", items: ['Reward Shaping']},
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/compsys726_pokemon_agent" },
      { name: "Report", type: "pdf", url: "https://drive.google.com/file/d/1ABq-CQpiaAv2rdwKyb8yoJcPHz3Ixkhv/view?usp=sharing"}
    ],
    image: "/thumbnails/ai-pokemon.png",
    folder: "ai-pokemon",
    media: [
      { type: 'image', url: 'LAPSACvSAC.png', caption: 'Comparison of LAPSAC and SAC algorithms.' },
      { type: 'image', url: 'LAPSAC-results.jpg', caption: 'Results of LAPSAC algorithm over 11k steps.' },
      { type: 'video', url: 'https://drive.google.com/file/d/1kRjxY74VfFWnQa9WYEQhZA6JAEkyN_Jm/preview', caption: 'Video showcasing the performance of the trained agent.' }
    ]
  },
  {
    id : 9,
    title: "Weld Gap Detection",
    year: 2024,
    category: "Software",
    description: "Computer Vision system for detecting weld gap size and location",
    longDesc: "tbd",
    tags: ["OpenCV", "Computer Vision"],
    techStack: [
      { label: "Tools and Frameworks", items: ['OpenCV']},
      { label: "Techniques", items: ['Sobel Filtering', 'Feature Detection']},
    ],
    links: [
      { name: "Github", type: "github", url: "https://github.com/VndrewJ/Computer-vision-project"},
    ],
    image: "/thumbnails/weld-gap-detection.jpg",
    folder: "weld-gap-detection",
    media: [
      { type: 'image', url: 'interim-filter1.JPG', caption: 'Vertical Sobel filter applied to an image of a weld seam.'},
      { type: 'image', url: 'interim-filter2.JPG', caption: 'Binary Thresholding occurs to create an edge mask on the weld seam.' },
      { type: 'image', url: 'weld-gap.jpg', caption: 'Hough Line Transform is applied to the edge mask to detect lines in the image.'},
      { type: 'image', url: 'original.jpg', caption: 'Original image of the weld seam.'}
    ]
  },
];