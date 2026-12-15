import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Sprout,
} from "lucide-react";

// UBAH DATA DI BAGIAN INI SEBELUM WEBSITE DIPUBLIKASIKAN.
const site = {
  cooperativeName: "KDKMP Desa SukaMaju",
  village: "Desa SukaMaju",
  whatsapp: "6282172716552", // Ganti dengan nomor admin, gunakan format 62 tanpa + atau spasi.
  products: [
    {
      id: "small",
      name: "Kemasan Praktis",
      weight: "500 gram",
      price: "Rp 15.000",
      note: "Cocok untuk kebutuhan rumah tangga",
    },
    {
      id: "large",
      name: "Kemasan Hemat",
      weight: "1 kilogram",
      price: "Rp 28.000",
      note: "Lebih hemat untuk kebutuhan rutin",
    },
  ],
};

function orderLink(productName: string) {
  const message = `Assalamu'alaikum, saya ingin memesan Tepung Mocaf KDKMP. Produk: ${productName}. Mohon informasi ketersediaan dan cara pembayarannya.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#beranda" aria-label="KDKMP beranda">
          <span className="brand-mark">
            <Sprout size={25} />
          </span>
          <span>
            <strong>KDKMP</strong>
            <small>{site.village}</small>
          </span>
        </a>
        <nav className="nav">
          <a href="#profil">Profil</a>
          <a href="#logo">Logo</a>
          <a href="#produk">Unit Bisnis</a>
          <a href="#kontak" className="nav-cta">
            Hubungi Kami
          </a>
        </nav>
      </header>

      <section className="hero" id="beranda">
        <div className="hero-copy">
          <span className="eyebrow">
            <Leaf size={15} /> UNIT BISNIS PANGAN LOKAL
          </span>
          <h1>
            Pangan Lokal,
            <br />
            <em>Potensi Besar.</em>
          </h1>
          <p>
            Tepung mocaf berbahan dasar singkong sebagai pilihan bahan pangan
            untuk keluarga dan pelaku usaha. Bersama KDKMP, kita dukung produk
            lokal dan ekonomi desa.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#produk">
              Lihat Produk <ArrowRight size={17} />
            </a>
            <a
              className="button button-outline"
              href={orderLink("Pilihan produk")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Pesan via WhatsApp
            </a>
          </div>
          <div className="hero-points">
            <span>
              <CheckCircle2 size={16} /> Berbahan dasar singkong
            </span>
            <span>
              <CheckCircle2 size={16} /> Mendukung produk lokal
            </span>
          </div>
        </div>
        <div className="hero-image-wrap">
          <Image
            src="/images/tepung-mocaf-kdkmp.png"
            alt="Kemasan tepung mocaf KDKMP dengan bahan singkong"
            fill
            priority
            className="hero-image"
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="image-tag">
            <span>Produk Unggulan</span>
            <strong>Tepung Mocaf</strong>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div>
          <Sprout />
          <span>
            <strong>Dari potensi desa</strong>
            <small>Mengangkat bahan pangan lokal</small>
          </span>
        </div>
        <div>
          <Package />
          <span>
            <strong>Pilihan kemasan</strong>
            <small>Sesuaikan dengan kebutuhan</small>
          </span>
        </div>
        <div>
          <ShieldCheck />
          <span>
            <strong>Pemesanan mudah</strong>
            <small>Hubungi admin melalui WhatsApp</small>
          </span>
        </div>
      </section>

      <section className="section about" id="profil">
        <div className="section-kicker">TENTANG KAMI</div>
        <div className="section-heading">
          <h2>
            Mengenal <em>{site.cooperativeName}</em>
          </h2>
          <p>
            Koperasi menjadi wadah untuk mengembangkan potensi ekonomi
            masyarakat melalui kegiatan usaha yang dikelola bersama.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <span className="round-icon">
              <Sprout />
            </span>
            <h3>Profil Koperasi</h3>
            <p>
              {site.cooperativeName} hadir untuk mendorong kegiatan ekonomi
              produktif, memperkuat usaha masyarakat, dan membuka peluang
              pemasaran produk lokal.
            </p>
          </div>
          <div className="about-card">
            <span className="round-icon">
              <Leaf />
            </span>
            <h3>Visi</h3>
            <p>
              Menjadi koperasi desa yang mandiri, terpercaya, dan mampu
              memberikan nilai tambah bagi anggota serta masyarakat.
            </p>
          </div>
          <div className="about-card">
            <span className="round-icon">
              <ShieldCheck />
            </span>
            <h3>Misi</h3>
            <p>
              Mengelola unit usaha secara profesional, memperluas akses pasar,
              dan mengembangkan potensi sumber daya lokal secara berkelanjutan.
            </p>
          </div>
        </div>
      </section>

      <section className="logo-section" id="logo">
        <div className="logo-symbol">
          <Sprout size={48} />
        </div>
        <div>
          <div className="section-kicker light">IDENTITAS KOPERASI</div>
          <h2>Logo & Identitas KDKMP</h2>
          <p>
            Area ini dapat diisi dengan logo resmi KDKMP. Simbol daun pada
            desain microsite menjadi elemen visual sementara yang
            merepresentasikan pertumbuhan, pangan, dan potensi desa.
          </p>
          <p className="logo-note">
            Catatan: unggah logo resmi koperasi ke folder{" "}
            <code>public/images</code>, lalu ganti simbol sementara ini dengan
            file logo tersebut.
          </p>
        </div>
      </section>

      <section className="section products" id="produk">
        <div className="section-kicker">UNIT BISNIS KDKMP</div>
        <div className="section-heading centered">
          <h2>
            Tepung Mocaf <em>Pilihan Anda</em>
          </h2>
          <p>
            Pilih ukuran kemasan sesuai kebutuhan. Klik tombol pesan untuk
            menghubungi admin melalui WhatsApp.
          </p>
        </div>
        <div className="product-feature">
          <div className="product-photo">
            <Image
              src="/images/tepung-mocaf-kdkmp.png"
              alt="Produk tepung mocaf KDKMP"
              fill
              className="product-image"
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div className="product-info">
            <span className="product-label">PRODUK UNGGULAN</span>
            <h3>Tepung Mocaf KDKMP</h3>
            <p>
              Tepung mocaf merupakan tepung berbahan dasar singkong yang diolah
              melalui proses fermentasi. Dapat digunakan sebagai alternatif
              bahan dalam berbagai olahan pangan.
            </p>
            <ul>
              <li>
                <CheckCircle2 /> Bahan dasar singkong
              </li>
              <li>
                <CheckCircle2 /> Dapat digunakan untuk aneka olahan
              </li>
              <li>
                <CheckCircle2 /> Mendukung pemanfaatan potensi lokal
              </li>
            </ul>
            <div className="price-list">
              {site.products.map((product) => (
                <article className="price-card" key={product.id}>
                  <div>
                    <span>{product.name}</span>
                    <strong>{product.weight}</strong>
                    <small>{product.note}</small>
                  </div>
                  <div className="price-action">
                    <b>{product.price}</b>
                    <a
                      href={orderLink(
                        `${product.name} (${product.weight}) - ${product.price}`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Pesan <ArrowRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <small className="edit-hint">
              Berat dan harga di atas adalah contoh. Silakan sesuaikan dengan
              harga jual resmi koperasi pada bagian konfigurasi.
            </small>
          </div>
        </div>
      </section>

      <section className="order-banner" id="kontak">
        <div>
          <span className="section-kicker light">PESAN SEKARANG</span>
          <h2>Tertarik mencoba Tepung Mocaf KDKMP?</h2>
          <p>
            Hubungi admin kami untuk informasi stok, pemesanan, dan pembelian.
          </p>
        </div>
        <a
          className="button button-light"
          href={orderLink("Tepung Mocaf KDKMP")}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} /> Chat WhatsApp
        </a>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">
            <Sprout size={22} />
          </span>
          <span>
            <strong>{site.cooperativeName}</strong>
            <small>Unit Bisnis Penjualan Tepung Mocaf</small>
          </span>
        </div>
        <p>
          <MapPin size={15} /> {site.village}
        </p>
        <small>
          © {new Date().getFullYear()} KDKMP. Bersama membangun ekonomi desa.
        </small>
      </footer>

      <a
        className="wa-float"
        href={orderLink("Tepung Mocaf KDKMP")}
        target="_blank"
        rel="noreferrer"
        aria-label="Pesan melalui WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}
