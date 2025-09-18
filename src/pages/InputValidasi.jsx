import React, { useState } from "react";
import LayoutApp from "../layout/LayoutApp";
import InputLabel from "../components/InputLabel";

export default function InputValidasi() {
    const [modalOpen, setModalOpen] = useState(false);
    const [newId, setNewId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        image: "",
        category: "",
    });

    const [errors, setErrors] = useState({});
    const [descCount, setDescCount] = useState(50);


    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "price") {
            const numeric = value.replace(/[^0-9]/g, "");
            setFormData({
                ...formData,
                [name]: numeric
                    ? "Rp. " + parseInt(numeric, 10).toLocaleString("id-ID")
                    : "",
            });
            return;
        }

        if (name === "description") {
            setDescCount(50 - value.length);
        }

        setFormData({ ...formData, [name]: value });
    };

    const validate = () => {
        let newErrors = {};

        // judul
        if (!formData.title) {
            newErrors.title = "Judul wajib diisi";
        } else if (!/^[a-zA-Z0-9 ]+$/.test(formData.title)) {
            newErrors.title = "Judul hanya boleh huruf & angka, simbol tidak diperbolehkan";
        } else if (formData.title.length > 16) {
            newErrors.title = "Judul maksimal 16 karakter";
        }

        // harga
        const priceNum = parseInt(formData.price.replace(/[^\d]/g, ""), 10);
        if (!formData.price) {
            newErrors.price = "Harga wajib diisi";
        } else if (isNaN(priceNum)) {
            newErrors.price = "Harga harus berupa angka";
        } else if (priceNum < 10000) {
            newErrors.price = "Minimal harga Rp 10.000";
        } else if (priceNum > 1000000) {
            newErrors.price = "Maksimal harga Rp 1.000.000";
        }

        // deskripsi
        if (!formData.description) {
            newErrors.description = "Deskripsi wajib diisi";
        } else if (!/^[a-zA-Z0-9 ]*$/.test(formData.description)) {
            newErrors.description = "Deskripsi hanya boleh huruf & angka, simbol tidak diperbolehkan";
        } else if (formData.description.length > 50) {
            newErrors.description = "Deskripsi maksimal 50 karakter";
        }

        // gambat
        if (!formData.image) {
            newErrors.image = "URL gambar wajib diisi";
        } else if (formData.image.length > 100) {
            newErrors.image = "URL gambar maksimal 100 karakter";
        } else if (!formData.image.includes("https://")) {
            newErrors.image = "URL gambar harus mengandung https://";
        }

        //kategori
        if (!formData.category) {
            newErrors.category = "Kategori wajib diisi";
        } else if (!/^[a-zA-Z0-9 ]+$/.test(formData.category)) {
            newErrors.category = "Kategori hanya boleh huruf & angka, simbol tidak diperbolehkan";
        } else if (formData.category.length > 20) {
            newErrors.category = "Kategori maksimal 20 karakter";
        }


        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;
        try {
            const res = await fetch("https://fakestoreapi.com/products", {
                method: "POST",
                body: JSON.stringify({
                    title: formData.title,
                    price: parseInt(formData.price.replace(/\./g, ""), 10),
                    description: formData.description,
                    image: formData.image,
                    category: formData.category,
                }),
            });

            const json = await res.json();
            console.log("Response API:", json);

            setNewId(json.id);
            setModalOpen(true);

            setFormData({
                title: "",
                price: "",
                description: "",
                image: "",
                category: "",
            });
            setDescCount(50);
            setErrors({});
        } catch (err) {
            console.error(err);
            alert("Gagal menambahkan produk!");
        }
    };
    return (
        <LayoutApp title="Form Input Data Validasi">
            <div className="w-full flex flex-col gap-[8px] p-4">
                <InputLabel
                    lable="Judul"
                    placholder="ex: Bunga maung keliaran"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    name="title"
                    validation={errors.title}
                />
                <InputLabel
                    lable="Harga"
                    placholder="ex: 12000"
                    type="text"
                    value={formData.price}
                    onChange={handleChange}
                    name="price"
                    validation={errors.price}
                />
                <InputLabel
                    lable="Deskripsi"
                    placholder="ex: Barang Bagus Amana"
                    type="text"
                    vvalue={formData.description}
                    onChange={handleChange}
                    name="description"
                    validation={errors.description}
                />
                <p className="text-xs text-gray-500 text-right">
                    Sisa karakter: {descCount}
                </p>
                <InputLabel
                    lable="URL Gambar"
                    placholder="ex: htpps://xyz"
                    type="text"
                    value={formData.image}
                    onChange={handleChange}
                    name="image"
                    validation={errors.image}
                />
                <InputLabel
                    lable="Kategori"
                    placholder="ex: Benda/Makana/Minuman"
                    type="text"
                    value={formData.category}
                    onChange={handleChange}
                    name="category"
                    validation={errors.category}
                />

                <button
                    onClick={handleSubmit}
                    className="flex mt-8 w-full bg-blue-600 text-white font-semibold text-sm items-center justify-center p-3 rounded-lg cursor-pointer hover:bg-blue-700"
                >
                    Tambahkan
                </button>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div
                    className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full md:max-w-md bg-white rounded-t-2xl p-6 shadow-lg z-50 transition-transform duration-300
                            ${modalOpen ? "translate-y-0" : "translate-y-full"}`}
                >
                    <div className="mx-auto w-full flex flex-col gap-2">
                        <div
                            onClick={() => setModalOpen(false)}
                            className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4 cursor-pointer"
                        ></div>

                        <h2 className="text-lg font-semibold text-gray-700 mb-2 text-center">
                            Produk berhasil ditambahkan
                        </h2>
                        <p className="text-sm text-gray-600 text-center">
                            Data dengan <span className="font-semibold">ID: {newId}</span> berhasil ditambahkan.
                        </p>

                        <button
                            onClick={() => setModalOpen(false)}
                            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                        >
                            Oke
                        </button>
                    </div>
                </div>
            )}

        </LayoutApp>
    );
}