const MOTOR = {
            V: 220,        // Supply Voltage (V)
            Ra: 1.0,       // Armature Resistance (Ohms)
            Kphi: 1.35,    // Motor Constant K * Phi (V/(rad/s))
            J: 1.5,        // Moment of Inertia (kg.m^2)
            B: 0.02        // Viscous Friction (N.m/(rad/s))
        };

        let state = 'STOP'; // 'STOP', 'RUN', 'DYNAMIC', 'PLUG'
        let Rb = 10.0;      // External Braking Resistance

        // Dynamic Variables
        let speedRad = 0;   // Angular speed in rad/s
        let rpm = 0;        // Speed in Revolutions Per Minute
        let currentIa = 0;  // Armature current in Amperes
        
        // Time Counters
        let totalTime = 0;       // Total simulation elapsed time (s)
        let modeTime = 0;        // Time spent in current mode (pauses at 0 RPM during braking)
        let brakingStopped = false;

        // Reading Counter
        let readingCount = 0;

        // Graphing History
        const maxHistory = 500;
        let history = []; 

        // UI Elements
        const elStatus = document.getElementById('status-text');
        const elMeterRpm = document.getElementById('meter-rpm');
        const elMeterCurrent = document.getElementById('meter-current');
        const elMeterTime = document.getElementById('meter-time');
        const elMeterModeTime = document.getElementById('meter-mode-time');
        
        const sliderRb = document.getElementById('rb-slider');
        const dispRb = document.getElementById('rb-val-display');
        
        const elBadgeCount = document.getElementById('reading-counter-badge');
        const elTableCount = document.getElementById('table-reading-count');
        const elReadingsTbody = document.getElementById('readings-tbody');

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
            if (state !== newState) {
                modeTime = 0; // Reset mode/braking stopwatch when switching states
                brakingStopped = false;
            }
            state = newState;

            let statusStr = "Coasting (Disconnected)";
            let statusColor = "text-gray-600 bg-gray-100 border-gray-200";
            
            // Reset SVG Opacities
            pathRun.style.opacity = "0.15";
            pathDb.style.opacity = "0.15";
            pathPlug.style.opacity = "0.15";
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
                statusColor = "text-amber-700 bg-amber-50 border-amber-200";
                pathDb.style.opacity = "1";
                pathDb.classList.add('wire-active-db');
            } else if (state === 'PLUG') {
                statusStr = "Plugging Active";
                statusColor = "text-red-700 bg-red-50 border-red-200";
                pathPlug.style.opacity = "1";
                pathPlug.classList.add('wire-active-plug');
            }

            elStatus.textContent = statusStr;
            elStatus.parentElement.className = `px-4 py-2 rounded-lg border text-sm font-semibold flex items-center transition-colors duration-300 ${statusColor}`;
        }

        document.getElementById('btn-start').addEventListener('click', () => changeState('RUN'));
        document.getElementById('btn-db').addEventListener('click', () => changeState('DYNAMIC'));
        document.getElementById('btn-plug').addEventListener('click', () => changeState('PLUG'));
        document.getElementById('btn-stop').addEventListener('click', () => changeState('STOP'));

        // Reset Timers Button
        document.getElementById('btn-reset-timer').addEventListener('click', () => {
            totalTime = 0;
            modeTime = 0;
            brakingStopped = false;
            history = [];
            elMeterTime.textContent = "0.00";
            elMeterModeTime.textContent = "0.00";
        });

        // Record Reading Button (Reading Counter)
        document.getElementById('btn-record').addEventListener('click', () => {
            readingCount++;
            elBadgeCount.textContent = readingCount;
            elTableCount.textContent = readingCount;

            const emptyRow = document.getElementById('empty-row');
            if (emptyRow) emptyRow.remove();

            const modeLabels = {
                'RUN': '<span class="text-emerald-600 font-sans font-semibold">Normal Run</span>',
                'DYNAMIC': '<span class="text-amber-600 font-sans font-semibold">Dynamic Braking</span>',
                'PLUG': '<span class="text-red-600 font-sans font-semibold">Plugging</span>',
                'STOP': '<span class="text-gray-600 font-sans font-semibold">Disconnected</span>'
            };

            const row = document.createElement('tr');
            row.className = "hover:bg-gray-50 transition-colors";
            row.innerHTML = `
                <td class="py-3 px-4 font-bold text-gray-800">#${readingCount}</td>
                <td class="py-3 px-4">${modeLabels[state]}</td>
                <td class="py-3 px-4 text-gray-700">${Rb.toFixed(1)} Ω</td>
                <td class="py-3 px-4 text-sky-600 font-semibold">${totalTime.toFixed(2)} s</td>
                <td class="py-3 px-4 text-purple-600 font-semibold">${modeTime.toFixed(2)} s</td>
                <td class="py-3 px-4 text-emerald-600 font-bold">${Math.round(rpm)} RPM</td>
                <td class="py-3 px-4 text-amber-600 font-bold">${currentIa.toFixed(2)} A</td>
            `;
            elReadingsTbody.prepend(row);
        });

        // Clear Table Button
        document.getElementById('btn-clear-readings').addEventListener('click', () => {
            readingCount = 0;
            elBadgeCount.textContent = "0";
            elTableCount.textContent = "0";
            elReadingsTbody.innerHTML = `
                <tr id="empty-row">
                    <td colspan="7" class="py-6 text-center text-gray-400 font-sans">
                        No readings recorded yet. Start the motor and click <strong>"+ Record Reading"</strong> to log data.
                    </td>
                </tr>
            `;
        });

        // --- Physics Simulation Loop ---
        const dt = 0.01; // 10ms step
        let uiTick = 0;

        setInterval(() => {
            let V_applied = 0;
            let R_eq = MOTOR.Ra;

            if (state === 'RUN') {
                V_applied = MOTOR.V;
                R_eq = MOTOR.Ra;
            } else if (state === 'DYNAMIC') {
                V_applied = 0;
                R_eq = MOTOR.Ra + Rb;
            } else if (state === 'PLUG') {
                V_applied = -MOTOR.V;
                R_eq = MOTOR.Ra + Rb;
            } else if (state === 'STOP') {
                V_applied = 0;
                R_eq = Infinity;
            }

            // Back EMF (Eb = K * phi * w)
            let Eb = MOTOR.Kphi * speedRad;

            // Armature Current (Ia = (V - Eb) / R)
            if (R_eq === Infinity) {
                currentIa = 0;
            } else {
                currentIa = (V_applied - Eb) / R_eq;
            }

            // Torque & Angular Acceleration
            let Tm = MOTOR.Kphi * currentIa;
            let Tload = MOTOR.B * speedRad;
            let alpha = (Tm - Tload) / MOTOR.J;
            
            let prevRpm = rpm;
            speedRad += alpha * dt;
            rpm = speedRad * (60 / (2 * Math.PI));

            // Advance Timers
            if (state !== 'STOP' || Math.abs(rpm) > 0.5) {
                totalTime += dt;
            }

            // Mode / Braking Stop Timer logic:
            // During Dynamic Braking or Plugging, freeze the mode stopwatch the exact moment speed hits 0 RPM
            if (state === 'DYNAMIC' || state === 'PLUG') {
                if (!brakingStopped) {
                    if ((prevRpm > 0 && rpm <= 0) || (prevRpm < 0 && rpm >= 0) || Math.abs(rpm) < 0.5) {
                        brakingStopped = true;
                    } else {
                        modeTime += dt;
                    }
                }
            } else if (state === 'RUN') {
                modeTime += dt;
            }

            // Record History for Graph
            history.push({ t: totalTime, rpm: rpm, ia: currentIa });
            if (history.length > maxHistory) {
                history.shift();
            }

            // Update Digital Meters smoothly every 50ms
            uiTick++;
            if (uiTick >= 5) {
                uiTick = 0;
                elMeterRpm.textContent = Math.round(rpm);
                elMeterCurrent.textContent = currentIa.toFixed(1);
                elMeterTime.textContent = totalTime.toFixed(2);
                elMeterModeTime.textContent = modeTime.toFixed(2);
            }

        }, dt * 1000);

        // --- Render Canvas Graph ---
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
            
            ctx.fillStyle = '#111827';
            ctx.fillRect(0, 0, w, h);

            // Grid Line (Zero Axis)
            ctx.strokeStyle = '#374151';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            let maxRpm = 1600;
            let maxIa = 200;

            for (let point of history) {
                if (Math.abs(point.rpm) > maxRpm) maxRpm = Math.abs(point.rpm) * 1.2;
                if (Math.abs(point.ia) > maxIa) maxIa = Math.abs(point.ia) * 1.2;
            }

            const scaleY_Rpm = (h / 2) / maxRpm;
            const scaleY_Ia = (h / 2) / maxIa;
            const tStart = history[0].t;
            const tEnd = history[history.length - 1].t;
            const tSpan = Math.max(tEnd - tStart, 0.1);

            // Speed (RPM) Curve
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

            // Current (Ia) Curve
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

        changeState('STOP');
        requestAnimationFrame(drawGraph);
