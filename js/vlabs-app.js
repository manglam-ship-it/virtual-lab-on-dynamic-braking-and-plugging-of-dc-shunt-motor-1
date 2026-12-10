(() => {
  "use strict";

  const PRETEST_DATA = [
    {
      question: "What happens to the armature supply during dynamic braking of a DC shunt motor?",
      answers: {
        a: "It is connected to a higher AC voltage",
        b: "It is disconnected from the DC supply and connected across a resistor",
        c: "The field winding is short-circuited",
        d: "Supply polarity is reversed while connected"
      },
      explanations: {
        a: "Incorrect. A DC shunt motor operates on DC, not AC.",
        b: "Correct! In dynamic (rheostatic) braking, the armature is disconnected from the DC supply and connected across a braking resistor Rb while field excitation remains ON.",
        c: "Incorrect. Field excitation must be maintained to generate back EMF Eb.",
        d: "Incorrect. Reversing armature polarity while connected to the supply is plugging, not dynamic braking."
      },
      correctAnswer: "b"
    },
    {
      question: "Why is an external braking resistance (Rb) added during plugging?",
      answers: {
        a: "To increase motor speed above rated value",
        b: "To eliminate back EMF completely",
        c: "To limit the high armature current caused by (V + Eb)",
        d: "To reverse the shunt field current"
      },
      explanations: {
        a: "Incorrect. Rb limits braking current; it does not raise rated speed.",
        b: "Incorrect. Back EMF depends on flux and speed, not Rb.",
        c: "Correct! During plugging, V and Eb act in the same direction, so Ia = -(V + Eb)/(Ra + Rb). External resistance Rb keeps Ia within safe limits.",
        d: "Incorrect. The shunt field remains connected in the same polarity."
      },
      correctAnswer: "c"
    },
    {
      question: "Back EMF (Eb) in a DC motor is directly proportional to:",
      answers: {
        a: "Armature resistance only",
        b: "Flux per pole and rotational speed",
        c: "Moment of inertia only",
        d: "External braking resistance"
      },
      explanations: {
        a: "Incorrect. Armature resistance causes an Ia·Ra voltage drop, not Eb.",
        b: "Correct! Eb = K · Φ · ω, so it is directly proportional to magnetic flux per pole and angular speed.",
        c: "Incorrect. Moment of inertia J determines mechanical acceleration/deceleration rate.",
        d: "Incorrect. Rb limits armature current in the external loop."
      },
      correctAnswer: "b"
    },
    {
      question: "In dynamic braking, what is the braking torque when the motor speed reaches zero?",
      answers: {
        a: "Maximum",
        b: "Zero",
        c: "Equal to rated starting torque",
        d: "Infinite"
      },
      explanations: {
        a: "Incorrect. Braking current and torque decay as speed drops.",
        b: "Correct! At ω = 0, Eb = 0, so Ia = 0 and braking torque Tm = K · Φ · Ia becomes zero; the motor stays at rest.",
        c: "Incorrect. With no supply connected to the armature, no torque exists at standstill.",
        d: "Incorrect. Zero EMF yields zero current."
      },
      correctAnswer: "b"
    }
  ];

  const POSTTEST_DATA = [
    {
      question: "Compared to dynamic braking at the same speed and Rb, plugging generally produces:",
      answers: {
        a: "Lower armature current and slower stopping",
        b: "Higher initial braking current and faster deceleration",
        c: "Zero current in the armature",
        d: "No change in speed"
      },
      explanations: {
        a: "Incorrect. Plugging adds supply voltage V to Eb, increasing braking current.",
        b: "Correct! Because the driving EMF is (V + Eb) instead of Eb alone, plugging develops larger braking current and stops the motor faster.",
        c: "Incorrect. Armature current is very high during plugging unless limited by Rb.",
        d: "Incorrect. High reverse torque decelerates the motor rapidly."
      },
      correctAnswer: "b"
    },
    {
      question: "Increasing Rb during dynamic braking while speed is still high will:",
      answers: {
        a: "Increase the magnitude of initial braking current",
        b: "Decrease the magnitude of initial braking current",
        c: "Reverse the direction of the shunt field",
        d: "Make back EMF equal to supply voltage"
      },
      explanations: {
        a: "Incorrect. Since |Ia| = Eb / (Ra + Rb), larger Rb lowers |Ia|.",
        b: "Correct! Increasing total loop resistance (Ra + Rb) reduces the magnitude of initial braking current and results in gentler braking.",
        c: "Incorrect. Rb is only in the armature braking loop.",
        d: "Incorrect. Eb depends on speed and flux."
      },
      correctAnswer: "b"
    },
    {
      question: "Why must a zero-speed switch or timely disconnection be used during plugging?",
      answers: {
        a: "To prevent the motor from accelerating in the reverse direction after stopping",
        b: "To recharge the DC supply source",
        c: "To open the shunt field circuit",
        d: "To reduce armature resistance to zero"
      },
      explanations: {
        a: "Correct! Even at zero speed, reversed supply voltage V remains across the armature, driving reverse rotation unless disconnected.",
        b: "Incorrect. Plugging dissipates energy as heat; it is not regenerative braking.",
        c: "Incorrect. Opening the field under voltage is hazardous.",
        d: "Incorrect. Armature resistance Ra is a physical winding property."
      },
      correctAnswer: "a"
    },
    {
      question: "In the simulation, if V = 220 V, Eb = 180 V, Ra = 1 Ω, and Rb = 9 Ω, what is the current magnitude during plugging?",
      answers: {
        a: "4 A",
        b: "18 A",
        c: "22 A",
        d: "40 A"
      },
      explanations: {
        a: "Incorrect. 4 A corresponds to (220 - 180) / 10.",
        b: "Incorrect. 18 A corresponds to dynamic braking: 180 / (1 + 9) = 18 A.",
        c: "Incorrect. 22 A corresponds to 220 / 10 at zero speed.",
        d: "Correct! |Ia| = (V + Eb) / (Ra + Rb) = (220 + 180) / (1 + 9) = 400 / 10 = 40 A."
      },
      correctAnswer: "d"
    }
  ];

  const SECTIONS = {
    aim: `
      <h2>Aim</h2>
      <p>To study <strong>Dynamic Braking</strong> and <strong>Plugging (Reverse Current Braking)</strong> of a DC shunt motor and analyze its speed-time and armature current-time characteristics under varying external braking resistances.</p>
      <ul>
        <li>Observe normal startup and steady-state operation of a 220 V DC shunt motor.</li>
        <li>Compare <strong>Dynamic Braking</strong> and <strong>Plugging</strong> in terms of peak armature current (<code>Ia</code>) and stopping time.</li>
        <li>Investigate how varying external braking resistance (<code>Rb</code>) limits braking current and alters deceleration time.</li>
        <li>Verify why plugging causes reverse acceleration if the armature is not disconnected at zero speed.</li>
      </ul>
    `,
    theory: `
      <h2>1. Normal Running of a DC Shunt Motor</h2>
      <p>In normal operation, the armature and shunt field are connected across a DC supply voltage <code>V</code>. As the rotor accelerates to angular speed <code>ω</code>, it generates a back electromotive force (EMF) proportional to flux and speed:</p>
      <div class="vl-formula">E<sub>b</sub> = K &middot; &Phi; &middot; &omega; &nbsp;&nbsp;|&nbsp;&nbsp; I<sub>a</sub> = (V &minus; E<sub>b</sub>) / R<sub>a</sub> &nbsp;&nbsp;|&nbsp;&nbsp; T<sub>m</sub> = K &middot; &Phi; &middot; I<sub>a</sub></div>

      <h2>2. Dynamic Braking (Rheostatic Braking)</h2>
      <p>In dynamic braking, the armature is disconnected from the DC supply while field excitation is maintained, and a braking resistor <code>Rb</code> is connected across the armature. Because the rotor still has rotational inertia, the generated EMF <code>Eb</code> drives current through <code>(Ra + Rb)</code>, producing a retarding torque that converts kinetic energy into heat in the resistors. Once speed reaches zero, braking torque vanishes.</p>
      <div class="vl-formula">V<sub>applied</sub> = 0 V &nbsp;&nbsp;|&nbsp;&nbsp; I<sub>a</sub> = (0 &minus; E<sub>b</sub>) / (R<sub>a</sub> + R<sub>b</sub>) = &minus;E<sub>b</sub> / (R<sub>a</sub> + R<sub>b</sub>)</div>

      <h2>3. Plugging (Reverse Current Braking)</h2>
      <p>In plugging, the armature supply terminals are reversed while the motor is still rotating forward. The supply voltage <code>V</code> and the back EMF <code>Eb</code> now act in the same direction around the armature loop, resulting in a large braking current and strong deceleration. An external resistance <code>Rb</code> is added to limit armature current to a safe value. If the supply is not disconnected near zero speed, the motor will accelerate in the reverse direction.</p>
      <div class="vl-formula">I<sub>a</sub> = &minus;(V + E<sub>b</sub>) / (R<sub>a</sub> + R<sub>b</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; J &middot; (d&omega;/dt) = T<sub>m</sub> &minus; B &middot; &omega;</div>

      <figure class="vl-diagram">
        <img src="./experiment/images/dc-braking-diagram.svg" alt="DC Shunt Motor Dynamic Braking and Plugging Circuit Diagram">
        <figcaption>Figure 1: DC Shunt Motor Armature Circuit Modes (Normal Run, Dynamic Braking, and Plugging)</figcaption>
      </figure>

      <h2>4. Comparison Summary</h2>
      <table class="vl-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Dynamic Braking</th>
            <th>Plugging</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Armature Supply</strong></td>
            <td>Disconnected (0 V across armature)</td>
            <td>Reversed polarity</td>
          </tr>
          <tr>
            <td><strong>Driving EMF in Loop</strong></td>
            <td>Back EMF only (<code>Eb</code>)</td>
            <td>Supply + Back EMF (<code>V + Eb</code>)</td>
          </tr>
          <tr>
            <td><strong>At Zero Speed (&omega; = 0)</strong></td>
            <td>Braking torque drops to zero; stays stopped</td>
            <td>Strong reverse torque remains; reverses direction if not cut off</td>
          </tr>
          <tr>
            <td><strong>Power Loss</strong></td>
            <td>Kinetic energy dissipated in <code>Ra + Rb</code></td>
            <td>Both kinetic energy and supply power dissipated</td>
          </tr>
        </tbody>
      </table>
    `,
    procedure: `
      <h2>Part A: Normal Startup &amp; Dynamic Braking</h2>
      <ol>
        <li>Open the <strong>Simulation</strong> tab and verify the circuit diagram and telemetry meters.</li>
        <li>Set the <strong>External Braking Resistance (<code>Rb</code>)</strong> slider to <code>10.0 Ω</code>.</li>
        <li>Click <strong>Start Motor (Normal Run)</strong> and wait until the motor speed (<code>RPM</code>) settles at steady state.</li>
        <li>Click <strong>Apply Dynamic Braking</strong> and observe the active circuit path, the drop in <code>RPM</code>, the armature current (<code>Ia</code>), the Mode/Stop Timer, and the live graph.</li>
        <li>Click <strong>+ Record Reading</strong> to log observations, then repeat Steps 2–4 with <code>Rb = 5.0 Ω</code> and <code>Rb = 25.0 Ω</code>, noting how braking deceleration and peak current change.</li>
      </ol>

      <h2>Part B: Plugging (Reverse Current Braking)</h2>
      <ol>
        <li>Click <strong>Start Motor (Normal Run)</strong> and allow the motor to reach steady speed.</li>
        <li>Set <code>Rb</code> to <code>15.0 Ω</code> first so initial current remains controlled.</li>
        <li>Click <strong>Apply Plugging</strong> and observe the rapid deceleration and high magnitude of <code>Ia</code> on the telemetry display and graph.</li>
        <li>Watch what happens when <code>RPM</code> crosses zero if <strong>Disconnect (Coast)</strong> is not pressed—the motor accelerates in the reverse direction.</li>
        <li>Click <strong>Disconnect (Coast)</strong> to bring the circuit back to an open/coasting state.</li>
      </ol>
      <p><button class="vl-pill-btn" id="btnJumpSim">Launch Interactive Simulator &rarr;</button></p>
    `,
    simulation: `
      <div class="sim-embed-bar">
        <span style="font-size:14px;color:#334155;font-weight:600;">Perform Normal Run, Dynamic Braking, and Plugging experiments inside the DC Shunt Motor Simulator below:</span>
        <a class="vl-pill-btn" style="text-decoration:none;padding:7px 14px;font-size:13px;" href="./experiment/simulation/index.html" target="_blank">Open Simulation in Full Tab &#8599;</a>
      </div>
      <iframe class="sim-frame" src="./experiment/simulation/index.html" title="Dynamic Braking and Plugging of DC Shunt Motor Simulation"></iframe>
    `,
    references: `
      <h2>Recommended Textbooks &amp; References</h2>
      <ul>
        <li><strong>P. S. Bimbhra</strong>, <em>Electrical Machinery</em>, Khanna Publishers — Chapters on DC Machines, Speed Control, and Braking of DC Motors.</li>
        <li><strong>A. E. Fitzgerald, Charles Kingsley Jr., and Stephen D. Umans</strong>, <em>Electric Machinery</em>, McGraw-Hill Education — DC Motor steady-state and transient dynamics.</li>
        <li><strong>G. K. Dubey</strong>, <em>Fundamentals of Electrical Drives</em>, Narosa Publishing House — Electric braking methods (regenerative, dynamic, and plugging).</li>
        <li><strong>B. L. Theraja and A. K. Theraja</strong>, <em>A Textbook of Electrical Technology (Vol. II: AC and DC Machines)</em>, S. Chand Publishing.</li>
      </ul>
      <h2>Related IIT Virtual Labs (DC Shunt Motor &amp; Speed Control)</h2>
      <ul>
        <li><a href="https://ems-iitr.vlabs.ac.in/" target="_blank" rel="noopener noreferrer">IIT Roorkee — Electrical Machines Virtual Lab (Portal)</a></li>
        <li><a href="https://ems-iitr.vlabs.ac.in/exp/dcshunt-motor-armature-control/" target="_blank" rel="noopener noreferrer">IIT Roorkee — Speed Control of DC Motor by Armature Resistance Control</a></li>
        <li><a href="https://ems-iitr.vlabs.ac.in/exp/dcmotor-field-resistance-control/" target="_blank" rel="noopener noreferrer">IIT Roorkee — Speed Control of DC Motor by Field Resistance Control</a></li>
        <li><a href="https://ems-iitr.vlabs.ac.in/exp/dcmotor-ward-leonard/" target="_blank" rel="noopener noreferrer">IIT Roorkee — Speed Control of DC Motor Using Ward-Leonard Method</a></li>
        <li><a href="https://ems-iitr.vlabs.ac.in/exp/load-characteristics-dc-shunt/" target="_blank" rel="noopener noreferrer">IIT Roorkee — Load Characteristics of DC Shunt Generator</a></li>
        <li><a href="https://ci-iitkgp.vlabs.ac.in/exp/study-dc-motor/" target="_blank" rel="noopener noreferrer">IIT Kharagpur — Study of DC Motor (Control &amp; Instrumentation Virtual Lab)</a></li>
        <li><a href="https://ci-iitkgp.vlabs.ac.in/exp/dc-speed-position-control/" target="_blank" rel="noopener noreferrer">IIT Kharagpur — Study and Operation of DC Speed and Position Control Setup</a></li>
        <li><a href="https://pe1-iitd.vlabs.ac.in/" target="_blank" rel="noopener noreferrer">IIT Delhi — Power Electronics I Virtual Lab (DC-DC Converters &amp; Drive Control)</a></li>
      </ul>
      <h2>Other Virtual Labs (DC Machines &amp; Electric Drives)</h2>
      <ul>
        <li><a href="https://em-coep.vlabs.ac.in/exp/speed-control-dc-motor/" target="_blank" rel="noopener noreferrer">COEP Technological University Pune — Speed Control of Separately Excited DC Motor</a></li>
        <li><a href="https://em-coep.vlabs.ac.in/exp/load-test-dc-motor/" target="_blank" rel="noopener noreferrer">COEP Technological University Pune — Load Test on Separately Excited DC Motor</a></li>
        <li><a href="https://ied-nitk.vlabs.ac.in/exp/exp-motor-forward-reverse-direction-control-nitk/index.html" target="_blank" rel="noopener noreferrer">NITK Surathkal — Industrial Electric Drives Lab (Motor Forward &amp; Reverse Direction Control)</a></li>
        <li><a href="https://www.vlab.co.in/broad-area-electrical-engineering" target="_blank" rel="noopener noreferrer">Virtual Labs (MoE Govt. of India) — Electrical Engineering Broad Area Portal</a></li>
      </ul>
      <h2>Key Governing Equations</h2>
      <div class="vl-formula">Dynamic Braking: I<sub>a</sub> = &minus;E<sub>b</sub> / (R<sub>a</sub> + R<sub>b</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; Plugging: I<sub>a</sub> = &minus;(V + E<sub>b</sub>) / (R<sub>a</sub> + R<sub>b</sub>)</div>
    `,
    feedback: `
      <h2>Experiment Feedback</h2>
      <p>Share your experience with the <strong>Dynamic Braking and Plugging of DC Shunt Motor</strong> Virtual Lab.</p>
      <form class="fb-form" id="feedbackForm">
        <label>Name <input type="text" id="fbName" required placeholder="Enter your name"></label>
        <label>Role
          <select id="fbRole">
            <option value="Student">Student</option>
            <option value="Faculty / Instructor">Faculty / Instructor</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label>Simulation &amp; Content Rating
          <select id="fbRate">
            <option value="5 - Excellent">5 - Excellent</option>
            <option value="4 - Very Good">4 - Very Good</option>
            <option value="3 - Good">3 - Good</option>
            <option value="2 - Fair">2 - Fair</option>
            <option value="1 - Needs Improvement">1 - Needs Improvement</option>
          </select>
        </label>
        <label>Comments &amp; Suggestions <textarea id="fbMsg" rows="4" required placeholder="What worked well or what can be improved?"></textarea></label>
        <div><button type="submit" class="vl-pill-btn">Submit Feedback</button></div>
        <div id="fbResult" style="font-weight:700;color:#059669;"></div>
      </form>
    `
  };

  function renderQuiz(container, title, questions) {
    let html = `<h2>${title}</h2><p>Select the best answer for all ${questions.length} questions and click <strong>Submit Answers</strong> to view instant explanations.</p>`;
    questions.forEach((q, idx) => {
      const opts = Object.entries(q.answers)
        .map(([key, txt]) => `
          <label class="quiz-opt">
            <input type="radio" name="q_${idx}" value="${key}"> <strong>${key.toUpperCase()}.</strong> ${txt}
          </label>
        `)
        .join("");
      html += `
        <div class="quiz-card" data-qidx="${idx}">
          <div class="quiz-q">Q${idx + 1}. ${q.question}</div>
          ${opts}
          <div class="quiz-exp" id="exp_${idx}"></div>
        </div>
      `;
    });
    html += `
      <div class="quiz-actions">
        <button class="vl-pill-btn" id="btnGradeQuiz">Submit Answers</button>
        <span class="quiz-score" id="quizScore"></span>
      </div>
    `;
    container.innerHTML = html;

    document.getElementById("btnGradeQuiz").addEventListener("click", () => {
      let score = 0;
      questions.forEach((q, idx) => {
        const chosen = document.querySelector(`input[name="q_${idx}"]:checked`);
        const expEl = document.getElementById(`exp_${idx}`);
        if (!chosen) {
          expEl.className = "quiz-exp wrong";
          expEl.textContent = `Not answered. Correct answer: ${q.correctAnswer.toUpperCase()}. ${q.explanations[q.correctAnswer]}`;
          return;
        }
        const val = chosen.value;
        if (val === q.correctAnswer) {
          score++;
          expEl.className = "quiz-exp correct";
          expEl.textContent = q.explanations[val];
        } else {
          expEl.className = "quiz-exp wrong";
          expEl.textContent = `${q.explanations[val]} (Correct: ${q.correctAnswer.toUpperCase()})`;
        }
      });
      document.getElementById("quizScore").textContent = `Your Score: ${score} / ${questions.length}`;
    });
  }

  function loadSection(sectionKey) {
    const content = document.getElementById("sectionContent");
    document.querySelectorAll(".vl-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });

    if (sectionKey === "pretest") {
      renderQuiz(content, "Pretest — DC Shunt Motor Braking Fundamentals", PRETEST_DATA);
      return;
    }
    if (sectionKey === "posttest") {
      renderQuiz(content, "Posttest — Dynamic Braking & Plugging Evaluation", POSTTEST_DATA);
      return;
    }

    content.innerHTML = SECTIONS[sectionKey] || SECTIONS.aim;

    if (sectionKey === "procedure") {
      const jumpBtn = document.getElementById("btnJumpSim");
      if (jumpBtn) jumpBtn.addEventListener("click", () => loadSection("simulation"));
    }

    if (sectionKey === "feedback") {
      const form = document.getElementById("feedbackForm");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = document.getElementById("fbName").value.trim();
          const role = document.getElementById("fbRole").value;
          const rating = document.getElementById("fbRate").value;
          const comments = document.getElementById("fbMsg").value.trim();

          const entry = { name, role, rating, comments, submittedAt: new Date().toISOString() };
          try {
            const existing = JSON.parse(localStorage.getItem("vlab_braking_feedback") || "[]");
            existing.push(entry);
            localStorage.setItem("vlab_braking_feedback", JSON.stringify(existing));
          } catch (_) {
            // Ignore storage restrictions
          }

          document.getElementById("fbResult").textContent = `✓ Thank you, ${name}! Your feedback (${rating}) has been recorded locally.`;
          form.reset();
        });
      }
    }
  }

  // Sidebar & Breadcrumb navigation
  document.querySelectorAll(".vl-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => loadSection(btn.dataset.section));
  });
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      loadSection(a.dataset.nav);
    });
  });

  // Hamburger collapse
  document.getElementById("btnSidebarToggle").addEventListener("click", () => {
    document.getElementById("vlLayout").classList.toggle("collapsed");
  });

  // Star rating & modals
  const starBtns = document.querySelectorAll("#starRating button");
  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.star);
      starBtns.forEach((s) => s.classList.toggle("dim", Number(s.dataset.star) > val));
    });
  });

  const modal = document.getElementById("vlModal");
  function openModal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    modal.hidden = false;
  }
  document.getElementById("btnCloseModal").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

  document.getElementById("btnRateMe").addEventListener("click", () => {
    openModal("Rate This Virtual Lab", `<p>Thank you for rating the <strong>Dynamic Braking and Plugging of DC Shunt Motor</strong> Virtual Lab! You can also submit detailed feedback in the <strong>Feedback</strong> tab.</p>`);
  });

  document.getElementById("btnReportBug").addEventListener("click", () => {
    openModal("Report a Bug", `<p>Found a circuit, telemetry, or graphing issue? Please note the operating mode (Normal Run, Dynamic Braking, or Plugging) and report it to your lab instructor or submit details under the <strong>Feedback</strong> tab.</p>`);
  });

  // Initial view: Aim
  loadSection("aim");
})();
