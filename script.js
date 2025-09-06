document.getElementById("topupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const game = document.getElementById("game").value;
  const userId = document.getElementById("userId").value;
  const nominal = document.getElementById("nominal").value;
  const payment = document.getElementById("payment").value;

  const resultDiv = document.getElementById("result");
  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    <h3>📦 Ringkasan Pesanan - Yonz Store</h3>
    <p><strong>Game:</strong> ${game}</p>
    <p><strong>ID Player:</strong> ${userId}</p>
    <p><strong>Nominal:</strong> Rp ${nominal}</p>
    <p><strong>Metode Pembayaran:</strong> ${payment}</p>
    <p><em>Terima kasih telah order di <strong>Yonz Store</strong>. Silakan selesaikan pembayaran sesuai metode yang dipilih.</em></p>
  `;
});
