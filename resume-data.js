/* ============================================================
   RESUME DATA — edit this file whenever your resume changes.
   No need to touch the HTML file at all.

   Rules:
   - Keep the quotes ("...") around every piece of text.
   - Keep the commas between items in a list.
   - To add a new project, copy a whole { ... } block inside
     the projects array and edit the fields.
   - To add a new bullet point, copy a line inside "bullets"
     and edit the text.
   - Save the file, then just refresh the site in your browser.
   ============================================================ */

const data = {
  name: "Aadit Girish Pradhan",
  location: "Thane, Maharashtra, India",
  phone: "+91-7045071546",
  email: "pra.aadit@gmail.com",
  linkedin: "https://linkedin.com/in/aadit-pradhan",
  github: "https://github.com/aaditpradhan",

  summary: "E&TC Engineering student (VESIT, 2027) with hands-on experience across ESP32, STM32, FPGA, and LoRa platforms — delivering 4 shipped embedded systems projects spanning IoT, RF communication, and real-time firmware.",

  education: {
    school: "Vivekanand Education Society's Institute of Technology",
    degree: "B.Tech in Electronics and Telecommunication Engineering (IoT)",
    dates: "07 2023 – 06 2027",
    place: "Mumbai, India"
  },

  // Add or rename skill categories freely — they render in this order.
  skills: {
    "Programming Languages": ["C", "Python", "Verilog", "MATLAB"],
    "Hardware & Platforms": ["ESP32", "STM32", "Arduino", "Raspberry Pi", "FPGA (Spartan-7)"],
    "Tools & Software": ["KiCad/EasyEDA", "Fusion360", "Linux", "MATLAB", "Simulink", "Vivado"]
  },

  // Add more jobs by copying a whole { ... } block below.
  experience: [
    {
      org: "Doordarshan, Mumbai",
      role: "Industrial Training",
      dates: "05 Jan 2026 – 17 Jan 2026",
      place: "Mumbai, India",
      bullets: [
        "Analysed RF transmission infrastructure and broadcast signal chain at a national television facility, mapping audio-video sync tolerances across 3 live studio setups."
      ]
    }
  ],

  // Add more projects by copying a whole { ... } block below.
  projects: [
    {
      name: "FPGA-Based Digital Clock System",
      tags: "Spartan-7 FPGA, Verilog HDL, Vivado, RTL Design",
      year: "2026",
      bullets: [
        "Designed and implemented a real-time digital clock system on Spartan-7 FPGA using Verilog HDL with modular RTL architecture for seconds, minutes, and hours counters.",
        "Developed integrated clock and stopwatch using cascaded modulo counters, clock division logic, and synchronous control circuits."
      ]
    },
    {
      name: "Roll and Pitch Estimation using CORDIC on FPGA",
      tags: "MPU6050, MicroBlaze, Vitis",
      year: "2026",
      bullets: [
        "Designed and implemented a custom fixed-point CORDIC arctangent processor in Verilog on Spartan-7 FPGA for real-time roll and pitch estimation using MPU6050 accelerometer data.",
        "Developed a vectoring-mode CORDIC architecture using iterative shift-add operations, achieving angular accuracy within 0.001° during Vivado XSim verification."
      ]
    },
    {
      name: "Brain Tumor Classification using CNN",
      tags: "TensorFlow, Keras, Python",
      year: "2026",
      bullets: [
        "Built a deep learning model for automated MRI brain tumor classification using a custom CNN with image pre-processing, augmentation, and optimized training, producing a reusable model saved in TensorFlow's keras format."
      ]
    },
    {
      name: "Smart Pill Dispenser",
      tags: "ESP32, RFID RC522, Firebase, Servo, IR",
      year: "2026",
      bullets: [
        "Built a smart medicine dispensing system with RFID-based patient identification (RC522) and automated servo-controlled tray delivery across 4 patient medication profiles.",
        "Integrated Firebase Realtime Database over HTTP to fetch patient schedules and log dosage events in real time, enabling remote monitoring."
      ]
    }
  ],

  // Add more lines to this list as you complete new certifications.
  certifications: [
    "Mastering Microcontroller and Embedded Driver Development — Udemy, 2025",
    "High-Speed Board Design – System On Module — Udemy, 2025",
    "Machine Learning Specialization — Coursera, Stanford Online, 2026"
  ]
};
