document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("salaryForm");
  const salaryInput = document.getElementById("salary");
  const countrySelect = document.getElementById("country");
  const resultDiv = document.getElementById("result");
  const resultList = document.getElementById("resultList");
  const downloadBtn = document.getElementById("downloadPdf");

  // Tasas de cambio fijas (ejemplo)
  const rates = {
    DOP: 58.5,
    EUR: 0.92,
    MXN: 18.1,
    COP: 3900,
    ARS: 950,
    BRL: 5.2,
    CLP: 930,
    USD: 1,
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const salary = parseFloat(salaryInput.value);
    const currency = countrySelect.value;

    if (!salary || !currency || !rates[currency]) return;

    const retention = salary * 0.1;
    const netUsd = salary - retention;
    const converted = (netUsd * rates[currency]).toFixed(2);
    const depositDate = new Date().toLocaleDateString("es-ES");

    // Mostrar resultados
    resultList.innerHTML = `
      <li><strong>Salario original (USD):</strong> $${salary}</li>
      <li><strong>Retención aplicada (USD):</strong> $${retention.toFixed(2)}</li>
      <li><strong>Salario neto (USD):</strong> $${netUsd.toFixed(2)}</li>
      <li><strong>Salario neto (${currency}):</strong> ${converted} ${currency}</li>
      <li><strong>Tipo de cambio (1 USD =):</strong> ${rates[currency]} ${currency}</li>
      <li><strong>Fecha de depósito:</strong> ${depositDate}</li>
    `;

    resultDiv.classList.remove("hidden");
    downloadBtn.classList.remove("hidden");

    // Guardar info en el botón para PDF
    downloadBtn.dataset.pdf = JSON.stringify({
      salary,
      retention: retention.toFixed(2),
      netUsd: netUsd.toFixed(2),
      converted,
      currency,
      rate: rates[currency],
      depositDate,
    });
  });

  // Generar PDF
  downloadBtn.addEventListener("click", () => {
    const pd = downloadBtn.dataset.pdf;
    if (!pd) return;
    const info = JSON.parse(pd);

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // 🔹 Encabezado
    doc.setFontSize(18);
    doc.setTextColor(51, 51, 51); // Gris oscuro
    doc.text("Recibo de Salario", 14, 20);

    // 🔹 Filas de datos
    const rows = [
      ["Salario original (USD)", `$ ${info.salary}`],
      ["Retención aplicada (USD)", `$ ${info.retention}`],
      ["Salario neto (USD)", `$ ${info.netUsd}`],
      [`Salario neto (${info.currency})`, `${info.converted} ${info.currency}`],
      ["Tipo de cambio (1 USD =)", `${info.rate} ${info.currency}`],
      ["Fecha de depósito", info.depositDate],
    ];

    // 🔹 Tabla con estilo en grises
    doc.autoTable({
      startY: 30,
      head: [["Concepto", "Valor"]],
      body: rows,
      theme: "grid",
      headStyles: {
        fillColor: [64, 64, 64], // Gris fuerte
        textColor: 255,
        halign: "center",
      },
      bodyStyles: {
        fillColor: [245, 245, 245], // Gris claro
        textColor: [0, 0, 0],
      },
      alternateRowStyles: {
        fillColor: [224, 224, 224], // Gris intermedio
      },
      styles: {
        fontSize: 12,
        cellPadding: 4,
      },
    });

    // 🔹 Guardar PDF
    doc.save("recibo_salario.pdf");
  });
});
