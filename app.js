let studentName = "";
let completedLevels = { 1: false, 2: false, 3: false };

const examQuestions = [
  {
    q: "1. En el espacio cartesiano 3D de Blender, ¿qué eje representa la altura vertical por defecto?",
    options: ["Eje X (Rojo)", "Eje Y (Verde)", "Eje Z (Azul)"],
    answer: 2
  },
  {
    q: "2. ¿Cuál es la principal diferencia estructural entre un software CAD tradicional y Blender?",
    options: [
      "CAD usa superficies matemáticas NURBS/B-Rep y Blender usa mallas poligonales (Vértices, Aristas y Caras)",
      "Blender solo trabaja en 2D y CAD en 3D",
      "Blender no soporta unidades métricas reales"
    ],
    answer: 0
  },
  {
    q: "3. ¿Por qué es obligatorio aplicar la escala (Ctrl + A → Scale) tras redimensionar un objeto en Object Mode?",
    options: [
      "Para cambiar el color del material",
      "Para que herramientas CAD como Bevel o Inset actúen de forma uniforme y métricamente exacta",
      "Para eliminar los vértices duplicados"
    ],
    answer: 1
  },
  {
    q: "4. ¿Qué tipo de polígono de 4 lados se considera el estándar óptimo para mantener flujos de bordes (Edge Loops) limpios?",
    options: ["Tri (Triángulo)", "Quad (Cuadrilátero)", "N-Gon"],
    answer: 1
  },
  {
    q: "5. ¿Para qué se utiliza el '3D Cursor' en flujos de modelado de precisión?",
    options: [
      "Como punto de pivote arbitrario para rotar, escalar o instanciar componentes con exactitud",
      "Para renderizar sombras en tiempo real",
      "Para borrar caras automáticamente"
    ],
    answer: 0
  },
  {
    q: "6. ¿Qué ocurre si una pieza exportada a impresión 3D tiene sus 'Normales' invertidas?",
    options: [
      "Aumenta la resolución de la malla",
      "El laminador (Slicer) interpreta mal el interior y exterior del sólido, generando huecos o errores",
      "Se convierte automáticamente en un archivo NURBS"
    ],
    answer: 1
  },
  {
    q: "7. ¿Qué ventaja ofrece el uso del 'Stack de Modificadores' en Blender?",
    options: [
      "Permite realizar operaciones paramétricas no destructivas sin alterar permanentemente la malla base",
      "Reduce el tamaño del archivo a 0 KB",
      "Convierte cualquier malla en un plano 2D"
    ],
    answer: 0
  },
  {
    q: "8. ¿Qué operación booleana (CSG) se emplea para perforar un agujero cilíndrico dentro de un bloque mecánico?",
    options: ["Union (Unión)", "Difference (Diferencia)", "Intersect (Intersección)"],
    answer: 1
  },
  {
    q: "9. ¿Qué significa que una malla 3D sea 'Manifold' (estanca)?",
    options: [
      "Que tiene al menos 1 millón de polígonos",
      "Que forma un volumen cerrado sin agujeros, caras internas ni aristas compartidas por más de dos caras",
      "Que tiene aplicadas texturas PBR"
    ],
    answer: 1
  },
  {
    q: "10. En el Stack de Modificadores, si deseas simetría y biselado en toda la pieza unida, ¿qué modificador debe ir primero?",
    options: [
      "Mirror primero y Bevel después",
      "Bevel primero y Mirror después",
      "Solidify después de exportar el STL"
    ],
    answer: 0
  }
];

document.getElementById("register-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const inputName = document.getElementById("fullname").value.trim();
  if (!inputName) return;

  studentName = inputName;
  document.getElementById("student-name-header").textContent = studentName;
  document.getElementById("user-display").classList.remove("hidden");

  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("learning-screen").classList.remove("hidden");
  updateProgress(10);
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".level-content").forEach((sec) => sec.classList.add("hidden"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.remove("hidden");
  });
});

function checkActivity(level, isCorrect, btnElement) {
  const container = document.getElementById(`act-${level}-options`);
  const feedback = document.getElementById(`act-${level}-feedback`);
  const nextBtn = document.getElementById(`next-lvl-${level}`);

  container.querySelectorAll(".opt-btn").forEach((b) => {
    b.classList.remove("correct", "wrong");
  });

  if (isCorrect) {
    btnElement.classList.add("correct");
    feedback.style.color = "#10b981";
    feedback.textContent = "✅ ¡Correcto! Has dominado el concepto clave de este nivel.";
    completedLevels[level] = true;
    nextBtn.classList.remove("hidden");
    updateProgress(level * 30);
  } else {
    btnElement.classList.add("wrong");
    feedback.style.color = "#ef4444";
    feedback.textContent = "❌ Respuesta incorrecta. Revisa la teoría superior e inténtalo de nuevo.";
  }
}

function unlockLevel(nextLvl) {
  const tab = document.getElementById(`tab-${nextLvl}`);
  tab.disabled = false;
  tab.textContent = tab.textContent.replace(" 🔒", "");
  tab.click();
}

function unlockExam() {
  const examTab = document.getElementById("tab-exam");
  examTab.disabled = false;
  examTab.textContent = "🎓 Evaluación Final";
  renderExam();
  examTab.click();
  updateProgress(95);
}

function updateProgress(percent) {
  document.getElementById("progress-fill").style.width = `${percent}%`;
  document.getElementById("progress-text").textContent = `${percent}% Completado`;
}

function renderExam() {
  const form = document.getElementById("quiz-form");
  form.innerHTML = "";

  examQuestions.forEach((item, index) => {
    const qDiv = document.createElement("div");
    qDiv.className = "question-card";

    let optionsHTML = "";
    item.options.forEach((opt, optIdx) => {
      optionsHTML += `
        <label class="radio-label">
          <input type="radio" name="q${index}" value="${optIdx}" required />
          <span>${opt}</span>
        </label>
      `;
    });

    qDiv.innerHTML = `<p>${item.q}</p>${optionsHTML}`;
    form.appendChild(qDiv);
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "btn btn-primary";
  submitBtn.textContent = "Finalizar y Calificar Evaluación";
  form.appendChild(submitBtn);
}

document.getElementById("quiz-form").addEventListener("submit", function (e) {
  e.preventDefault();
  let score = 0;

  examQuestions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && parseInt(selected.value) === item.answer) {
      score += 1.0;
    }
  });

  const finalScore = score.toFixed(1);
  const passed = score >= 7.0;

  document.getElementById("learning-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  const banner = document.getElementById("result-banner");
  const certWrapper = document.getElementById("certificate-wrapper");

  if (passed) {
    banner.className = "result-banner pass";
    banner.innerHTML = `
      <h2>🎉 ¡Felicitaciones, ${studentName}!</h2>
      <p>Has aprobado la evaluación con <strong>${finalScore} / 10.0</strong>. Tu certificado está listo para descargar.</p>
    `;
    certWrapper.classList.remove("hidden");

    document.getElementById("cert-student-name").textContent = studentName;
    document.getElementById("cert-score").textContent = `${finalScore} / 10.0`;
    document.getElementById("cert-date").textContent = new Date().toLocaleDateString("es-ES");
    document.getElementById("cert-id").textContent = `CAD-${Math.floor(100000 + Math.random() * 900000)}`;
  } else {
    banner.className = "result-banner fail";
    banner.innerHTML = `
      <h2>⚠️ Calificación Insuficiente: ${finalScore} / 10.0</h2>
      <p>Necesitas una nota mínima de <strong>7.0 / 10.0</strong> para obtener el certificado. Repasa los conceptos e inténtalo nuevamente.</p>
    `;
    certWrapper.classList.add("hidden");
  }
});

function resetQuiz() {
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("learning-screen").classList.remove("hidden");
  document.getElementById("quiz-form").reset();
}

async function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const certElement = document.getElementById("certificate");

  const canvas = await html2canvas(certElement, { scale: 2 });
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("landscape", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 10, 15, pdfWidth - 20, pdfHeight - 20);
  pdf.save(`Certificado_Blender_CAD_${studentName.replace(/\s+/g, "_")}.pdf`);
}

async function downloadImage() {
  const certElement = document.getElementById("certificate");
  const canvas = await html2canvas(certElement, { scale: 2 });
  const link = document.createElement("a");
  link.download = `Certificado_Blender_CAD_${studentName.replace(/\s+/g, "_")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
