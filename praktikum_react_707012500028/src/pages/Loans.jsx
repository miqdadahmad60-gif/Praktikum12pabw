
import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { Link } from "react-router-dom";

export default function Loans() {
    const [rows, S] = useState([]);
    const [err, E] = useState("");

    async function load() {
        try {
            S(await apiRequest("/loans"));
            E("");
        } catch (e) {
            E(e.message);
        }
    }

    useEffect(() => {
        load();
    }, []);

    // Fungsi mengembalikan buku
    async function ret(id) {
        try {
            await apiRequest(`/loans/${id}/return`, {
                method: "PATCH"
            });

            load();
        } catch (e) {
            E(e.message);
        }
    }

    // Fungsi menghapus peminjaman
    async function remove(id) {
        if (!window.confirm("Yakin ingin menghapus riwayat peminjaman ini?")) {
            return;
        }

        try {
            await apiRequest(`/loans/${id}`, {
                method: "DELETE"
            });

            load();
        } catch (e) {
            E(e.message);
        }
    }

    return (
        <section>
            <div className="section-head">
                <div>
                    <h1>Peminjaman Saya</h1>
                    <p className="muted">
                        Daftar buku yang pernah kamu pinjam.
                    </p>
                </div>

                <Link className="btn" to="/">
                    Cari Buku
                </Link>
            </div>

            {err && <div className="error">{err}</div>}

            <div className="panel table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Buku</th>
                            <th>Tanggal Pinjam</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map(l => (
                            <tr key={l.id}>
                                <td>{l.book?.title || "Buku"}</td>

                                <td>
                                    {new Date(l.borrowed_at).toLocaleDateString("id-ID")}
                                </td>

                                <td>
                                    <span className={
                                        l.status === "Dipinjam"
                                            ? "pill active"
                                            : "pill"
                                    }>
                                        {l.status}
                                    </span>
                                </td>

                                <td>
                                    <div className="flex gap-2">
                                        {l.status === "Dipinjam" && (
                                            <button
                                                className="btn small"
                                                onClick={() => ret(l.id)}
                                            >
                                                Kembalikan
                                            </button>
                                        )}

                                        <button
                                            className="btn small"
                                            style={{
                                                backgroundColor: "#dc2626",
                                                color: "white"
                                            }}
                                            onClick={() => remove(l.id)}
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {rows.length === 0 && (
                    <p className="empty">
                        Belum ada riwayat peminjaman.
                    </p>
                )}
            </div>
        </section>
    );
}
