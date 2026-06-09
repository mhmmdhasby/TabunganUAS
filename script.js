// ARRAY OBJECT + LOCAL STORAGE
let tabungan =
  JSON.parse(
    localStorage.getItem("DATA_SISWA")
  ) || [];

let indexEdit = -1;

// SIMPAN KE LOCAL STORAGE
function simpanKeStorage() {
  localStorage.setItem(
    "DATA_SISWA",
    JSON.stringify(tabungan)
  );
}

// FORMAT RUPIAH
function rupiah(angka) {
  return angka.toLocaleString("id-ID");
}

// TAMBAH SETORAN
function tambahSetoran() {

  const nama =
    document.getElementById("nama").value.trim();

  const jumlah =
    Number(
      document.getElementById("setoran").value
    );

  if (nama === "" || jumlah <= 0) {
    alert("Isi data dengan benar!");
    return;
  }

  const data = {
    nama: nama,
    setoran: jumlah
  };

  tabungan.push(data);

  simpanKeStorage();
  tampilRiwayat();

  document.getElementById("nama").value = "";
  document.getElementById("setoran").value = "";
}

// TAMPIL RIWAYAT
function tampilRiwayat() {

  let isi = "";

  tabungan.forEach(function(item, index) {

    isi += `
      <div class="item">
        ${index + 1}.
        ${item.nama}
        menabung
        <b>Rp${rupiah(item.setoran)}</b>
      </div>
    `;

  });

  document.getElementById(
    "riwayat"
  ).innerHTML = isi;
}

// HAPUS DATA TERAKHIR
function hapusTerakhir() {

  if (tabungan.length === 0) {
    alert("Data kosong!");
    return;
  }

  tabungan.pop();

  simpanKeStorage();
  tampilRiwayat();
}

// RESET SEMUA DATA
function resetTabungan() {

  tabungan = [];

  simpanKeStorage();
  tampilRiwayat();

  document.getElementById(
    "hasilSaldo"
  ).innerHTML = "";
}

// CETAK SALDO
function cetakSaldo() {

  let total = 0;

  tabungan.forEach(function(item) {
    total += item.setoran;
  });

  let bonus = 0;

  if (total > 1000000) {
    bonus = total * 0.07;
  }

  const saldoAkhir =
    total + bonus;

  document.getElementById(
    "hasilSaldo"
  ).innerHTML = `
    <div class="total">

      <h3>📋 Cetak Saldo</h3>

      <p>
        Total Saldo:
        <b>Rp${rupiah(total)}</b>
      </p>

      <p>
        Bonus 7%:
        <b>Rp${rupiah(bonus)}</b>
      </p>

      <p>
        Saldo Akhir:
        <b>Rp${rupiah(saldoAkhir)}</b>
      </p>

    </div>
  `;
}

// TAMPILKAN DATA SAAT HALAMAN DIBUKA
tampilRiwayat();