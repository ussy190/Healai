// ------------------- HEALTH TIPS -------------------
const tips = [
    "Drink plenty of water every day.",
    "Wash your hands regularly to avoid infections.",
    "Keep minor wounds clean and covered.",
    "Maintain a balanced diet rich in vitamins.",
    "Rest well to allow your body to heal."
  ];
  
  const tipsList = document.getElementById("tipsList");
  tips.forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
  
  // ------------------- PAYMENT VERIFICATION -------------------
  function verifyPaymentSystem() {
    const ref = document.getElementById("paymentRef").value.trim();
    const name = document.getElementById("payerName").value.trim();
    const resultDiv = document.getElementById("paymentResult");
  
    if (!ref || !name) {
      resultDiv.textContent = "Enter transaction reference and name.";
      resultDiv.className = "result yellow";
      return;
    }
  
    const verificationMessage = verifyPayment(ref, 5000, name);
    resultDiv.textContent = verificationMessage;
  }
  
  function verifyPayment(ref, amount, name) {
    const officialAccount = "9127061989";
    const correctAmount = 5000;
  
    if (amount === correctAmount && name.toLowerCase().includes("zahrau musa")) {
      generateReceipt(ref, "APPROVED", name);
      return "Payment Approved! Subscription Activated for 1 Month.";
    } else {
      generateReceipt(ref, "REJECTED", name);
      return "Fake Payment Detected – Access Denied";
    }
  }
  
  function generateReceipt(ref, status, name) {
    document.getElementById("receiptId").textContent = "RCPT" + Math.floor(Math.random() * 999999);
    document.getElementById("customerName").textContent = name || "User";
    document.getElementById("dateIssued").textContent = new Date().toLocaleString();
    document.getElementById("transactionRef").textContent = ref;
    const statusEl = document.getElementById("receiptStatus");
    statusEl.textContent = status;
    statusEl.className = "status " + (status === "APPROVED" ? "approved" : "rejected");
  }
  
  function downloadReceipt() {
    window.print();
  }
  
  // ------------------- SYMPTOM CHECKER -------------------
  async function checkSymptoms() {
    const input = document.getElementById("symptomInput").value.trim();
    const resultDiv = document.getElementById("symptomResult");
    const probDiv = document.getElementById("symptomProbability");
    const bodyImg = document.getElementById("bodyDiagram");
  
    if (!input) {
      resultDiv.textContent = "Please enter your symptoms.";
      resultDiv.className = "result yellow";
      return;
    }
  
    resultDiv.textContent = "Analyzing symptoms...";
    resultDiv.className = "result";
  
    // MOCK AI RESPONSE
    const causes = [
      { name: "Flu", probability: 70 },
      { name: "Common Cold", probability: 20 }
    ];
    const severity = "yellow";
    const organs = ["lungs", "throat"];
  
    resultDiv.textContent = `Possible causes: ${causes.map(c => `${c.name} (${c.probability}%)`).join(", ")}`;
    resultDiv.className = `result ${severity}`;
  
    // Display probability bars
    probDiv.innerHTML = "";
    causes.forEach(c => {
      const bar = document.createElement("div");
      bar.style.background = "#4caf50";
      bar.style.width = c.probability + "%";
      bar.style.color = "white";
      bar.style.padding = "5px";
      bar.style.margin = "5px 0";
      bar.style.borderRadius = "5px";
      bar.textContent = `${c.name}: ${c.probability}%`;
      probDiv.appendChild(bar);
    });
  }
  
  // ------------------- WOUND ANALYZER -------------------
  async function analyzeWound() {
    const input = document.getElementById("woundInput").files[0];
    const resultDiv = document.getElementById("woundResult");
  
    if (!input) {
      resultDiv.textContent = "Please upload an image of your wound.";
      resultDiv.className = "result yellow";
      return;
    }
  
    resultDiv.textContent = "Analyzing wound...";
    resultDiv.className = "result";
  
    // MOCK AI RESPONSE
    const response = "Wound appears minor. Clean, apply antiseptic, cover with sterile bandage. See doctor if worsens.";
    resultDiv.textContent = response;
    resultDiv.className = "result green";
  }
  
  // ------------------- DISEASE LOOKUP -------------------
  async function lookupDisease() {
    const input = document.getElementById("diseaseInput").value.trim();
    const resultDiv = document.getElementById("diseaseResult");
    const probDiv = document.getElementById("diseaseProbability");
    const bodyImg = document.getElementById("diseaseBodyDiagram");
  
    if (!input) {
      resultDiv.textContent = "Please enter a disease name.";
      resultDiv.className = "result yellow";
      return;
    }
  
    resultDiv.textContent = "Fetching disease info...";
    resultDiv.className = "result";
  
    // MOCK AI RESPONSE
    let response = "";
    let causes = [];
    let severity = "yellow";
    let organs = [];
  
    if (input.toLowerCase() === "diabetes") {
      response = "Diabetes: Chronic condition with blood sugar issues. Symptoms: frequent urination, thirst, fatigue. Care: diet, medication. Severity: Moderate.";
      causes = [{ name: "Diabetes", probability: 90 }];
      organs = ["pancreas", "kidneys", "heart"];
      severity = "red";
    } else if (input.toLowerCase() === "flu") {
      response = "Flu: Viral infection of respiratory system. Symptoms: fever, cough, fatigue. Care: rest, hydration. Severity: Moderate.";
      causes = [{ name: "Flu", probability: 80 }];
      organs = ["lungs", "throat"];
      severity = "yellow";
    } else {
      response = "Disease info not found. Consult healthcare professional.";
      causes = [{ name: input, probability: 50 }];
      severity = "green";
    }
  
    resultDiv.textContent = response;
    resultDiv.className = `result ${severity}`;
  
    probDiv.innerHTML = "";
    causes.forEach(c => {
      const bar = document.createElement("div");
      bar.style.background = "#4caf50";
      bar.style.width = c.probability + "%";
      bar.style.color = "white";
      bar.style.padding = "5px";
      bar.style.margin = "5px 0";
      bar.style.borderRadius = "5px";
      bar.textContent = `${c.name}: ${c.probability}%`;
      probDiv.appendChild(bar);
    });
  }
  