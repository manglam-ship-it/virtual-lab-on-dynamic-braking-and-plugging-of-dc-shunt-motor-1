

const MOTOR = {
            V: 220,        // Supply Voltage (V)
            Ra: 1.0,       // Armature Resistance (Ohms)
            Kphi: 1.35,    // Motor Constant K * Phi (V/(rad/s))
            J: 1.5,        // Moment of Inertia (kg.m^2)
            B: 0.02        // Viscous Friction (N.m/(rad/s))
        };
       


        let state = 'STOP'; // 'STOP', 'RUN', 'DYNAMIC', 'PLUG'
        let Rb = 10;        // External Braking Resistance

        // Dynamic Variables
        let speedRad = 0;   // Angular speed in rad/s
        let rpm = 0;        // Speed in Revolutions Per Minute
        let currentIa = 0;  // Armature current in Amperes
        let time = 0;       // Simulation time

        // Graphing History
        const maxHistory = 500; // Store last N frames
        let history = []; 
        let lastTime = performance.now();

        // UI Elements
        const elStatus = document.getElementById('status-text');
        const elMeterRpm = document.getElementById('meter-rpm');
        const elMeterCurrent = document.getElementById('meter-current');
        const sliderRb = document.getElementById('rb-slider');
        const dispRb = document.getElementById('rb-val-display');
        const canvas = document.getElementById('graph-canvas');
        const ctx = canvas.getContext('2d');

        // SVG Circuit Paths
        const pathRun = document.getElementById('path-run');
        const pathDb = document.getElementById('path-db');
        const pathPlug = document.getElementById('path-plug');

        // --- Event Listeners ---
        sliderRb.addEventListener('input', (e) => {
            Rb = parseFloat(e.target.value);
            dispRb.textContent = Rb.toFixed(1) + ' Ω';
        });

        function changeState(newState) {
            state = newState;
            // Update Status UI
            let statusStr = "Coasting (Disconnected)";
            let statusColor = "text-gray-600 bg-gray-100 border-gray-200";
            
            // Reset SVG Opacities
            pathRun.style.opacity = "0.1";
            pathDb.style.opacity = "0.1";
            pathPlug.style.opacity = "0.1";
            pathRun.classList.remove('wire-active-run');
            pathDb.classList.remove('wire-active-db');
            pathPlug.classList.remove('wire-active-plug');

            if (state === 'RUN') {
                statusStr = "Running Normal";
                statusColor = "text-green-700 bg-green-50 border-green-200";
                pathRun.style.opacity = "1";
                pathRun.classList.add('wire-active-run');
            } else if (state === 'DYNAMIC') {
                statusStr = "Dynamic Braking Active";
                statusColor = "text-yellow-700 bg-yellow-50 border-yellow-200";
                pathDb.style.opacity = "1";
                pathDb.classList.add('wire-active-db');
            } else if (state === 'PLUG') {
                statusStr = "Plugging Active";
                statusColor = "text-red-700 bg-red-50 border-red-200";
                pathPlug.style.opacity = "1";
                pathPlug.classList.add('wire-active-plug');
            }

            elStatus.textContent = statusStr;
            elStatus.parentElement.className = `px-4 py-2 rounded-lg border text-sm font-semibold transition-colors duration-300 ${statusColor}`;
        }

        document.getElementById('btn-start').addEventListener('click', () => changeState('RUN'));
        document.getElementById('btn-db').addEventListener('click', () => changeState('DYNAMIC'));
        document.getElementById('btn-plug').addEventListener('click', () => changeState('PLUG'));
        document.getElementById('btn-stop').addEventListener('click', () => changeState('STOP'));

        // --- Physics Simulation Loop (Fixed dt for stability) ---
        const dt = 0.01; // 10ms simulation step
        setInterval(() => {
            let V_applied = 0;
            let R_eq = MOTOR.Ra;

            // Determine Circuit Configuration based on State
            if (state === 'RUN') {
                V_applied = MOTOR.V;
                R_eq = MOTOR.Ra;
            } else if (state === 'DYNAMIC') {
                V_applied = 0;             // Supply disconnected
                R_eq = MOTOR.Ra + Rb;      // Connected across Rb
            } else if (state === 'PLUG') {
                V_applied = -MOTOR.V;      // Polarity reversed
                R_eq = MOTOR.Ra + Rb;      // Resistance inserted to limit current
            } else if (state === 'STOP') {
                V_applied = 0;
                R_eq = Infinity;           // Open circuit
            }

            // Calculate Back EMF (Eb = K * phi * w)
            let Eb = MOTOR.Kphi * speedRad;

            // Calculate Armature Current (Ia = (V - Eb) / R)
            if (R_eq === Infinity) {
                currentIa = 0;
            } else {
                currentIa = (V_applied - Eb) / R_eq;
            }

            // Calculate Motor Torque (Tm = K * phi * Ia)
            let Tm = MOTOR.Kphi * currentIa;

            // Calculate Load Torque (Assuming minimal friction load)
            let Tload = MOTOR.B * speedRad;

            // Update Angular Velocity (alpha = (Tm - Tload) / J)
            let alpha = (Tm - Tload) / MOTOR.J;
            speedRad += alpha * dt;

            // Convert to RPM
            rpm = speedRad * (60 / (2 * Math.PI));

            // Record History for Graph
            time += dt;
            history.push({ t: time, rpm: rpm, ia: currentIa });
            if (history.length > maxHistory) {
                history.shift();
            }

            // Update Digital Meters (decimated update rate for readability)
            if (Math.random() < 0.1) {
                elMeterRpm.textContent = Math.round(rpm);
                elMeterCurrent.textContent = currentIa.toFixed(1);
            }

        }, dt * 1000);

        // --- Render Canvas Graph (Sync with screen refresh) ---
        function resizeCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function drawGraph() {
            if (history.length < 2) {
                requestAnimationFrame(drawGraph);
                return;
            }

            const w = canvas.width;
            const h = canvas.height;
            
            // Clear Background
            ctx.fillStyle = '#111827'; // gray-900
            ctx.fillRect(0, 0, w, h);

            // Draw Grid Lines
            ctx.strokeStyle = '#374151';
            ctx.lineWidth = 1;
            ctx.beginPath();
            // Y-axis 0 line (Center)
            ctx.moveTo(0, h/2);
            ctx.lineTo(w, h/2);
            ctx.stroke();

            // Find Min/Max for Scaling
            let maxRpm = 1600; // Base scale
            let maxIa = 200;   // Base scale

            for (let point of history) {
                if (Math.abs(point.rpm) > maxRpm) maxRpm = Math.abs(point.rpm) * 1.2;
                if (Math.abs(point.ia) > maxIa) maxIa = Math.abs(point.ia) * 1.2;
            }

            const scaleY_Rpm = (h / 2) / maxRpm;
            const scaleY_Ia = (h / 2) / maxIa;
            const tStart = history[0].t;
            const tEnd = history[history.length - 1].t;
            const tSpan = Math.max(tEnd - tStart, 0.1);

            // Draw Speed (RPM) Curve - Emerald
            ctx.beginPath();
            ctx.strokeStyle = '#10b981'; 
            ctx.lineWidth = 2.5;
            for (let i = 0; i < history.length; i++) {
                const pt = history[i];
                const x = ((pt.t - tStart) / tSpan) * w;
                const y = (h / 2) - (pt.rpm * scaleY_Rpm);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw Current (Ia) Curve - Amber
            ctx.beginPath();
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 2.5;
            for (let i = 0; i < history.length; i++) {
                const pt = history[i];
                const x = ((pt.t - tStart) / tSpan) * w;
                const y = (h / 2) - (pt.ia * scaleY_Ia);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            requestAnimationFrame(drawGraph);
        }

        // Initialize Simulation & Animation Loop
        changeState('STOP');
        requestAnimationFrame(drawGraph);
