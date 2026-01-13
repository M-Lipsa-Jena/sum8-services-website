/* =========================================================
   EMI CALCULATOR LOGIC
   - Centralized logic for EMI calculation
   - Includes Years/Months toggle
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // We check if the calculator exists on the page before initializing
    if (document.getElementById("EMI-calculator") || document.querySelector(".calculator")) {
        initEMICalculator();
    }
});

function initEMICalculator() {
    const loanAmount = document.getElementById("loanAmount");
    const loanAmountInput = document.getElementById("loanAmountInput");
    const tenure = document.getElementById("tenure");
    const tenureInput = document.getElementById("tenureInput");
    const interestRate = document.getElementById("interestRate");
    const interestRateInput = document.getElementById("interestRateInput");

    // New Toggle Elements
    const toggleYears = document.getElementById("toggleYears");
    const toggleMonths = document.getElementById("toggleMonths");
    const tenureUnit = document.getElementById("tenureUnit");
    const minTenure = document.getElementById("minTenure");
    const maxTenure = document.getElementById("maxTenure");

    const emiAmount = document.getElementById("emiAmount");
    const principalDisplay = document.getElementById("principalDisplay");
    const interestDisplay = document.getElementById("interestDisplay");
    const totalDisplay = document.getElementById("totalDisplay");
    const scheduleBody = document.getElementById("scheduleBody");
    const emiCircle = document.querySelector(".emi-circle");

    let isMonthMode = false; // default is Years

    if (loanAmount && emiCircle) {
        const formatINR = (n) => Number(n).toLocaleString("en-IN");

        function updateTenureMode(mode) {
            if (mode === "months") {
                isMonthMode = true;
                toggleMonths?.classList.add("active");
                toggleYears?.classList.remove("active");
                if (tenureUnit) tenureUnit.textContent = "months";

                // Convert to months
                // If switching Years -> Months: value * 12
                tenure.max = 120;
                let newVal = Math.min(120, Math.round(tenure.value * 12));
                tenure.value = newVal;

                if (minTenure) minTenure.textContent = "1 month";
                if (maxTenure) maxTenure.textContent = "120 months";
            } else {
                isMonthMode = false;
                toggleYears?.classList.add("active");
                toggleMonths?.classList.remove("active");
                if (tenureUnit) tenureUnit.textContent = "yrs";

                tenure.max = 10;
                // Switching Months -> Years: value / 12
                let newVal = Math.min(10, Math.max(1, Math.round(tenure.value / 12)));
                tenure.value = newVal;

                if (minTenure) minTenure.textContent = "1 year";
                if (maxTenure) maxTenure.textContent = "10 years";
            }

            tenureInput.value = tenure.value;
            calculate();
        }

        // Toggle Listeners
        if (toggleYears && toggleMonths) {
            toggleYears.addEventListener("click", () => {
                if (isMonthMode) updateTenureMode("years");
            });
            toggleMonths.addEventListener("click", () => {
                if (!isMonthMode) updateTenureMode("months");
            });
        }

        function calculate() {
            const P = +loanAmount.value;
            const r = +interestRate.value / 12 / 100;

            // Calculate N (months) based on mode
            let n = +tenure.value;
            if (!isMonthMode) {
                n = n * 12; // If years, convert to months
            }

            if (n === 0) n = 1; // prevent divide by zero issues

            const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const total = emi * n;
            const interest = total - P;

            const principalAngle = (P / total) * 360;

            if (emiCircle) {
                emiCircle.style.background = `
            conic-gradient(
            rgb(8 50 106) 0deg,
            rgb(20 88 177) ${principalAngle}deg,
            #c4dd03 ${principalAngle}deg,
            #bed600 360deg
            )`;
            }

            if (emiAmount) emiAmount.textContent = formatINR(Math.round(emi));
            if (principalDisplay) principalDisplay.textContent = formatINR(P);
            if (interestDisplay) interestDisplay.textContent = formatINR(Math.round(interest));
            if (totalDisplay) totalDisplay.textContent = formatINR(Math.round(total));

            if (scheduleBody) {
                scheduleBody.innerHTML = "";
                let balance = P;

                // Limit table rows for performance if n is huge
                for (let i = 1; i <= n; i++) {
                    const int = balance * r;
                    const princ = emi - int;
                    balance -= princ;

                    scheduleBody.innerHTML += `
            <tr>
                <td>${i}</td>
                <td>₹${formatINR(Math.round(emi))}</td>
                <td>₹${formatINR(Math.round(princ))}</td>
                <td>₹${formatINR(Math.round(int))}</td>
                <td>₹${formatINR(Math.max(0, Math.round(balance)))}</td>
            </tr>`;
                }
            }
        }

        loanAmount.oninput = () => {
            loanAmountInput.value = formatINR(loanAmount.value);
            calculate();
        };

        loanAmountInput.oninput = () => {
            let rawValue = loanAmountInput.value.replace(/,/g, "");
            loanAmount.value = rawValue;
            calculate();
        };

        loanAmountInput.onblur = () => {
            loanAmountInput.value = formatINR(loanAmount.value);
        };

        // --- Tenure Slider ---
        tenure.oninput = () => {
            tenureInput.value = tenure.value;
            calculate();
        };

        // --- Tenure Input (Text) handling with Validation ---
        tenureInput.oninput = () => {
            // Prevent negative numbers automatically by checking value
            if (tenureInput.value < 0) {
                tenureInput.value = Math.abs(tenureInput.value);
            }

            if (tenureInput.value !== "") {
                let val = parseFloat(tenureInput.value);
                const max = isMonthMode ? 120 : 10;

                if (val > max) {
                    val = max;
                    tenureInput.value = max;
                }

                tenure.value = val;
                calculate();
            }
        };

        // On blur, force within bounds if empty or 0
        tenureInput.onblur = () => {
            let val = parseFloat(tenureInput.value);
            const max = isMonthMode ? 120 : 10;
            if (isNaN(val) || val < 1) {
                val = 1;
            } else if (val > max) {
                val = max;
            }
            tenureInput.value = val;
            tenure.value = val;
            calculate();
        };

        interestRate.oninput = () => {
            interestRateInput.value = interestRate.value;
            calculate();
        };
        interestRateInput.oninput = () => {
            interestRate.value = interestRateInput.value;
            calculate();
        };

        // Initial calculation
        calculate();

        // --- REPAYMENT SCHEDULE MODAL LOGIC ---
        const modal = document.getElementById("repaymentModal");
        const btn = document.getElementById("viewRepaymentScheduleBtn");
        const span = document.getElementsByClassName("close-modal")[0];

        if (btn && modal) {
            btn.onclick = function() {
                modal.style.display = "flex"; // Use flex to center
                calculate(); // Recalculate to ensure table is fresh
            }

            if (span) {
                span.onclick = function() {
                    modal.style.display = "none";
                }
            }

            window.onclick = function(event) {
                if (event.target == modal) {
                    modal.style.display = "none";
                }
            }
        }
    }
}
