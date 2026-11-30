export default function Header({ nama, nim }) {
  return (
    <header className="header">
      <div className="wrap header-in">
        <div>
          <h1>Dashboard Tugas Kuliah</h1>
          <p className="who">{nama} &middot; NIM {nim}</p>
        </div>
        <nav aria-label="Navigasi utama">
          <a href="#tugas">Tugas</a>
          <a href="#tambah">Tambah</a>
          <a href="../">Kembali ke Web Utama</a>
        </nav>
      </div>
    </header>
  )
}
