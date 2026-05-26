import { useEffect, useMemo, useState } from "react";

function App() {
  const [rentals, setRentals] = useState(() => {
    const saved = localStorage.getItem("rentals");
    return saved ? JSON.parse(saved) : [];
  });

  const [customer, setCustomer] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    localStorage.setItem("rentals", JSON.stringify(rentals));
  }, [rentals]);

  const addRental = () => {
    if (!customer || !date || !price) return;

const newRental = {
  id: Date.now(),
  customer,
  date,
  price: Number(price),
  shared: false,
};

    setRentals([newRental, ...rentals]);

    setCustomer("");
    setDate("");
    setPrice("");
  };

  const deleteRental = (id) => {
    setRentals(rentals.filter((rental) => rental.id !== id));
  };

  const toggleShared = (id) => {
  const updated = rentals.map((rental) => {
    if (rental.id === id) {
      return {
        ...rental,
        shared: !rental.shared,
      };
    }

    return rental;
  });

  setRentals(updated);
};

const totalIncome = useMemo(() => {
  return rentals.reduce((sum, rental) => {
    return sum + Number(rental.price || 0);
  }, 0);
}, [rentals]);

const monthlyIncome = useMemo(() => {
  const now = new Date();

  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  return rentals
    .filter((rental) => {
      if (!rental.date) return false;

      const [year, month] = rental.date.split("-");

      return (
        Number(month) === currentMonth &&
        Number(year) === currentYear
      );
    })
    .reduce((sum, rental) => {
      return sum + Number(rental.price || 0);
    }, 0);
}, [rentals]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-700 p-4">

      <div className="max-w-3xl mx-auto">

        <div className="backdrop-blur-lg bg-white/20 border border-white/20 rounded-3xl p-6 shadow-2xl">

          <h1 className="text-4xl font-bold text-white mb-2">
            Paddle Board Takip
          </h1>

          <p className="text-white/80 mb-8">
            Günlük kiralama ve gelir yönetimi
          </p>

          {/* İstatistik Kartları */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

            <div className="bg-white rounded-2xl p-5 shadow-lg">
              <p className="text-gray-500 text-sm">
                Bu Ay Kazanç
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₺{monthlyIncome}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-lg">
              <p className="text-gray-500 text-sm">
                Toplam Kazanç
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₺{totalIncome}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-lg">
              <p className="text-gray-500 text-sm">
                Toplam Kiralama
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {rentals.length}
              </h2>
            </div>

          </div>

          {/* Form */}

          <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">

            <h2 className="text-2xl font-semibold mb-5">
              Yeni Kiralama
            </h2>

            <div className="grid gap-4">

              <input
                className="border border-gray-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Müşteri Adı"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />

              <input
                type="date"
                className="border border-gray-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-400"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <input
                type="number"
                className="border border-gray-200 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Kiralama Ücreti"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <button
                onClick={addRental}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-2xl font-semibold text-lg hover:scale-[1.02] transition"
              >
                Kiralama Ekle
              </button>

            </div>

          </div>

          {/* Kiralama Listesi */}

          <div>

            <h2 className="text-2xl font-semibold text-white mb-4">
              Kiralama Geçmişi
            </h2>

            <div className="grid gap-4">

              {rentals.length === 0 && (
                <div className="bg-white rounded-2xl p-6 text-center text-gray-500">
                  Henüz kiralama kaydı yok.
                </div>
              )}

              {rentals.map((rental) => (
                <div
                  key={rental.id}
                  className="bg-white rounded-2xl p-5 shadow-lg flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-lg">
                      {rental.customer}
                    </p>

                    <p className="text-gray-500">
                      {rental.date}
                    </p>

                    <p className="text-blue-600 font-bold mt-1">
                      ₺{rental.price}
                    </p>
                  </div>

                 <div className="flex gap-2">

  <button
    onClick={() => toggleShared(rental.id)}
    className={`px-4 py-2 rounded-xl text-white transition font-medium
      ${
        rental.shared
          ? "bg-green-500 hover:bg-green-600"
          : "bg-orange-500 hover:bg-orange-600"
      }`}
  >
    {rental.shared ? "Paylaşıldı" : "Paylaşılmadı"}
  </button>

  <button
    onClick={() => deleteRental(rental.id)}
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
  >
    Sil
  </button>

</div>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;