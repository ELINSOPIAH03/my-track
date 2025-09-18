import React, { useState } from "react";
import LayoutApp from "../layout/LayoutApp";
import InputLabel from "../components/InputLabel";

export default function InputData() {
    const [modalOpen, setModalOpen] = useState(false);
    const [newId, setNewId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        image: "",
        category: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async () => {
        try {
            const res = await fetch("https://fakestoreapi.com/products", {
                method: "POST",
                body: JSON.stringify({
                    title: formData.title,
                    price: parseFloat(formData.price),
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
        } catch (err) {
            console.error(err);
            alert("Gagal menambahkan produk!");
        }
    };

    return (
        <LayoutApp title="Form Input Data">
            <div className="w-full flex flex-col gap-[8px] p-4">
                <InputLabel
                    lable="Judul"
                    placholder="ex: Bunga maung keliaran"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    name="title"
                />
                <InputLabel
                    lable="Harga"
                    placholder="ex: 12000"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    name="price"
                />
                <InputLabel
                    lable="Deskripsi"
                    placholder="ex: Barang Bagus Amana"
                    type="text"
                    vvalue={formData.description}
                    onChange={handleChange}
                    name="description"
                />
                <InputLabel
                    lable="URL Gambar"
                    placholder="ex: htpps://xyz"
                    type="text"
                    value={formData.image}
                    onChange={handleChange}
                    name="image"
                />
                <InputLabel
                    lable="Kategori"
                    placholder="ex: Benda/Makana/Minuman"
                    type="text"
                    value={formData.category}
                    onChange={handleChange}
                    name="category"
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
};