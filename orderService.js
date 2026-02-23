import { db } from './firebaseConfig';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

/**
 * Fungsi untuk menambahkan data pesanan baru ke koleksi 'orders' di Firestore.
 * @param {string} nama - Nama pelanggan
 * @param {string} noHp - Nomor HP pelanggan
 * @param {string} pesanan - Detail pesanan 
 */
export const addData = async (nama, noHp, pesanan) => {
    try {
        const docRef = await addDoc(collection(db, "orders"), {
            nama: nama,
            noHp: noHp,
            pesanan: pesanan,
            createdAt: serverTimestamp() // Opsional: menambahkan waktu pesanan dibuat
        });

        console.log("Berhasil! Pesanan tersimpan dengan ID:", docRef.id);
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Gagal menambahkan data:", error);
        return { success: false, error: error.message };
    }
};
