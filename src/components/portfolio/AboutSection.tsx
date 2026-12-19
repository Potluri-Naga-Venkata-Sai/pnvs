import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl font-bold mb-6"
        >
          <span className="text-primary mr-2">●</span> About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-muted-foreground leading-relaxed space-y-4"
        >
          <p>
            Hi! I'm <strong className="text-foreground">Naga Venkata Sai Potluri</strong>, a{" "}
            <strong className="text-foreground">Robotics &amp; Automation Engineer</strong> and{" "}
            <strong className="text-foreground">AI &amp; Software Developer</strong> pursuing my
            B.Tech in Computer Science &amp; Engineering (AI &amp; ML) at Lovely Professional
            University (<strong className="text-foreground">CGPA: 8.02</strong>, Class of 2027).
          </p>
          <p>
            I build intelligent systems across robotics, automation, computer vision, and generative
            AI — from an autonomous 6-axis robotic arm controller with inverse kinematics and
            Dijkstra motion planning (<strong className="text-foreground">Project Atlas</strong>,
            34.4% faster execution) to Human-in-the-Loop automation workflows using{" "}
            <strong className="text-foreground">Make.com, Automation Anywhere, UiPath</strong>, and
            Google Gemini. In AI/ML, I've trained <strong className="text-foreground">PyTorch</strong>{" "}
            vision models (MobileNetV3-Large timber defect sorting), fine-tuned{" "}
            <strong className="text-foreground">BERT/GPT</strong> models during my NLP internship at{" "}
            <strong className="text-foreground">Algo Tutor Academy</strong>, and shipped{" "}
            <strong className="text-foreground">Crackly</strong>, a full-stack AI interview platform.
          </p>
          <p>
            Backing this is a strong software engineering and problem-solving foundation —{" "}
            <strong className="text-foreground">500+ DSA problems</strong> solved across LeetCode,
            GeeksforGeeks, and HackerRank (Gold Badges in Python, Problem Solving, and C++), with
            hands-on systems work in C++, Java, Python, SQL, FastAPI, Docker, and AWS.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
