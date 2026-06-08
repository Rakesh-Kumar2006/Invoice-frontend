"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useReactToPrint } from "react-to-print";
import API from "@/services/api";

const InvoicePreview = dynamic(
  () => import("@/components/InvoicePreview"),
  { ssr: false }
);

type Item = {
  description: string;
  quantity: number;
  price: number;
};

export default function Dashboard() {
  const router = useRouter();

  const [invoices, setInvoices] = useState<any[]>([]);
  const [invoiceNo, setInvoiceNo] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [logo, setLogo] = useState<string>("");

  const [from, setFrom] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const [to, setTo] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const [items, setItems] = useState<Item[]>([
    { description: "", quantity: 1, price: 0 },
  ]);

  const componentRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: invoiceNo,
    pageStyle: "@page { margin: 20px }",
  });

  // ✅ AUTO INVOICE NUMBER
  useEffect(() => {
    const random = Math.floor(1000 + Math.random() * 9000);
    setInvoiceNo(`INV-${random}`);
  }, []);

  // ✅ AUTH CHECK + FETCH
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    } else {
      fetchInvoices();
    }
  }, []);

  // ✅ FETCH INVOICES (NO HEADERS NEEDED)
  const fetchInvoices = async () => {
    try {
      const res = await API.get("/invoices");
      setInvoices(res.data);
    } catch (error: any) {
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        router.push("/login");
      } else {
        console.error(error);
      }
    }
  };

  // ✅ LOGO UPLOAD
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Logo must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setLogo(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // ✅ ITEMS
  const addItem = () => {
    setItems([
      ...items,
      { description: "", quantity: 1, price: 0 },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (
    index: number,
    field: keyof Item,
    value: string | number
  ) => {
    const updated = [...items];
    (updated[index] as any)[field] = value;
    setItems(updated);
  };

  const getTotal = () => {
    return items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );
  };

  // ✅ CREATE INVOICE (NO HEADERS)
  const createInvoice = async () => {
    try {
      await API.post("/invoices", {
        invoiceNo,
        date,
        logo,
        from,
        to,
        items,
        total: getTotal(),
      });

      alert("Invoice Created ✅");
      fetchInvoices();
    } catch (error: any) {
      if (error.response?.status === 401) {
        alert("Session expired. Login again.");
        localStorage.removeItem("token");
        router.push("/login");
      } else {
        console.error(error);
        alert("Error creating invoice ❌");
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-5xl p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6 no-print">
          <h1 className="text-3xl font-bold">Invoice Dashboard</h1>
          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* FORM */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">

          <h2 className="text-xl mb-4 font-semibold no-print">
            Create Invoice
          </h2>

          <input
            type="file"
            onChange={handleLogoUpload}
            className="input mb-4 no-print"
          />

          <div className="flex flex-col md:flex-row gap-4 mb-6 no-print">
            <input
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              className="input"
              placeholder="Invoice Number"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input"
            />
          </div>

          {/* FROM */}
          <h3 className="font-semibold mb-2 no-print">From</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-6 no-print">
            <input className="input" placeholder="Name" value={from.name} onChange={(e)=>setFrom({...from,name:e.target.value})}/>
            <input className="input" placeholder="Email" value={from.email} onChange={(e)=>setFrom({...from,email:e.target.value})}/>
            <input className="input" placeholder="Address" value={from.address} onChange={(e)=>setFrom({...from,address:e.target.value})}/>
            <input className="input" placeholder="Phone" value={from.phone} onChange={(e)=>setFrom({...from,phone:e.target.value})}/>
          </div>

          {/* TO */}
          <h3 className="font-semibold mb-2 no-print">Bill To</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-6 no-print">
            <input className="input" placeholder="Name" value={to.name} onChange={(e)=>setTo({...to,name:e.target.value})}/>
            <input className="input" placeholder="Address" value={to.address} onChange={(e)=>setTo({...to,address:e.target.value})}/>
            <input className="input" placeholder="Phone" value={to.phone} onChange={(e)=>setTo({...to,phone:e.target.value})}/>
          </div>

          {/* ITEMS */}
          <h3 className="font-semibold mb-2 no-print">Items</h3>

          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-5 gap-3 mb-3 no-print">
              <input
                className="input col-span-2"
                placeholder="Description"
                value={item.description}
                onChange={(e) =>
                  handleItemChange(index, "description", e.target.value)
                }
              />
              <input
                type="number"
                className="input"
                value={item.quantity}
                onChange={(e) =>
                  handleItemChange(index, "quantity", Number(e.target.value))
                }
              />
              <input
                type="number"
                className="input"
                value={item.price}
                onChange={(e) =>
                  handleItemChange(index, "price", Number(e.target.value))
                }
              />
              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 px-2 rounded"
              >
                X
              </button>
            </div>
          ))}

          <button
            onClick={addItem}
            className="bg-yellow-500 px-3 py-1 rounded mb-6 no-print"
          >
            + Add Item
          </button>

          <div className="text-right text-lg font-bold mb-6">
            Total: ₹{getTotal()}
          </div>

          {/* PREVIEW */}
          <div className="flex justify-center bg-gray-800 p-4 rounded-lg overflow-auto">
            <div
              ref={componentRef}
              className="bg-white text-black shadow-lg"
              style={{
                width: "794px",
                minHeight: "1122px",
                padding: "24px",
              }}
            >
              <InvoicePreview
                from={from}
                to={to}
                items={items}
                invoiceNo={invoiceNo}
                date={date}
                logo={logo}
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6 no-print">
            <button
              onClick={handlePrint}
              className="bg-blue-500 px-4 py-2 rounded"
            >
              Download / Print PDF
            </button>

            <button
              onClick={createInvoice}
              className="bg-green-500 px-4 py-2 rounded"
            >
              Save Invoice
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}