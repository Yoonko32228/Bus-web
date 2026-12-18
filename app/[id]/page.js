"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
const API = "http://localhost:4000";

export default function Home() {
  const { id } = useParams();

  const [bus, setBus] = useState(null);
  const [customer, setCustomer] = useState("");
  const [quantity, setQuantity] = useState("");
  const [customersList, setCustomersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const getTickets = async () => {
    try {
      const response = await fetch(`${API}/buses/${id}/bookings`);
      if (!response.ok) return;
      const data = await response.json();
      setCustomersList(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getBusesDetails = async () => {
    try {
      const response = await fetch(`${API}/buses/${id}`);
      if (!response.ok) {
        setBus(null);
        setNotFound(true);
        return;
      }
      const data = await response.json();
      if (!data) {
        setNotFound(true);
        return;
      }
      setBus(data);
      setNotFound(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomerName = (event) => {
    setCustomer(event.target.value);
  };
  const handleQuantity = (event) => {
    setQuantity(event.target.value);
  };

  const buyTicket = async () => {
    const qty = Number(quantity);
    if (!customer.trim() || !qty || qty < 1) return;

    if (qty > bus.seats) {
      alert(`Ердөө ${bus.seats} суудал үлдсэн`);
      return;
    }

    try {
      const response = await fetch(`${API}/buses/${id}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: customer.trim(), quantity: qty }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.errorMessage || "Тасалбар авч чадсангүй");
        return;
      }
    } catch (error) {
      console.log(error);
      alert("Сервертэй холбогдож чадсангүй");
    }
  };
  const deleteTicket = async (bookingId) => {
    if (!bookingId) return;
    try {
      const response = await fetch(`${API}/bookings/${bookingId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const error = await response.json();
        alert(error.errorMessage || "Устгаж чадсангүй");
        return;
      }
      setCustomer("");
      setQuantity("");
      getBusesDetails();
      getTickets();
      alert("Амжилттай тасалбар  устгалаа");
    } catch (error) {
      console.log(error);
      alert("Сервертэй холбогдож чадсангүй");
    }
  };

  useEffect(() => {
    getBusesDetails();
    getTickets();
  }, [id]);
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-100 text-stone-500">
        Ачаалж байна...
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-stone-100 text-stone-900">
        <div className="text-6xl">🚌</div>
        <h1 className="text-2xl font-bold">Автобус олдсонгүй</h1>
        <Link
          href="/"
          className="font-semibold text-stone-500 hover:text-stone-900"
        >
          ← Бүх автобус
        </Link>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 text-stone-900">
      {bus && (
        <div className="mx-auto max-w-3xl">
          <a
            href="/"
            className="font-semibold text-stone-500 hover:text-stone-900"
          >
            ← Бүх автобус
          </a>
          <div className="mt-6 grid gap-4 sm:grid-cols-[240px_1fr]">
            <div className="flex h-56 items-center justify-center rounded-2xl bg-stone-900 text-8xl sm:h-auto">
              {bus.emoji}
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h1 className="text-3xl font-bold">{bus.city}</h1>
              <p className="mt-1 text-stone-500">Суудлын тоо: {bus.seats}</p>
              <input
                placeholder="Таны нэр"
                className="mt-6 w-full rounded-xl border border-stone-300 px-4 py-3"
                type="text"
                value={customer}
                onChange={handleCustomerName}
              />
              <input
                placeholder="1"
                className="mt-6 w-full rounded-xl border border-stone-300 px-4 py-3"
                type="Number"
                value={quantity}
                onChange={handleQuantity}
              />
              <button
                onClick={buyTicket}
                disabled={
                  !customer.trim() || !quantity.trim() || bus.seats <= 0
                }
                className="mt-3 w-full rounded-xl bg-stone-900 py-3 font-semibold text-white hover:bg-stone-700 disabled:bg-stone-200 disabled:text-stone-400"
              >
                {bus.seats <= 0 ? "Суудал дууссан" : "Тасалбар авах"}
              </button>
              <h1>Нийт: {bus.price * quantity}₮</h1>
            </div>
          </div>
        </div>
      )}
      <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 px-4 text-xl font-bold">
        Захиалгууд ({customersList.length})
        {customersList.map((ticket) => {
          return (
            <div
              key={ticket.id}
              className="mt-2 flex items-center justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-semibold text-gray-800">
                  {ticket.customer}
                </h1>
                <p className="text-base font-medium text-gray-500">
                  {ticket.quantity} суудал · {ticket.total}₮
                </p>
              </div>

              <div>
                <button
                  onClick={() => deleteTicket(ticket.id)}
                  className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-500 transition-colors duration-200 hover:bg-red-500 hover:text-white"
                >
                  Цуцлах
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
