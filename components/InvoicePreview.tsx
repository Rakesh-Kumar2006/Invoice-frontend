"use client";

type Item = {
  description: string;
  quantity: number;
  price: number;
};

type Props = {
  from: {
    name: string;
    email?: string;
    address: string;
    phone: string;
  };
  to: {
    name: string;
    address: string;
    phone: string;
  };
  items: Item[];
  invoiceNo: string;
  date: string;
  logo?: string;
};

export default function InvoicePreview({
  from,
  to,
  items,
  invoiceNo,
  date,
  logo,
}: Props) {
  const total = items.reduce(
    (acc: number, item: Item) =>
      acc + item.quantity * item.price,
    0
  );

  return (
    <div className="bg-white text-black p-12 w-full max-w-200 mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-start mb-10">
        
        {/* LEFT */}
        <div className="space-y-2 max-w-[60%]">
          {logo && (
            <img
              src={logo}
              alt="logo"
              className="h-16 object-contain"
            />
          )}

          <h2 className="text-2xl font-bold">
            {from.name || "Company Name"}
          </h2>

          <p className="text-sm text-gray-600">
            {from.email || "email@example.com"}
          </p>

          <p className="text-sm text-gray-600">
            {from.address || "Company Address"}
          </p>

          <p className="text-sm text-gray-600">
            {from.phone || "+91 XXXXXXXX"}
          </p>
        </div>

        {/* RIGHT */}
        <div className="text-right">
          <h1 className="text-4xl font-bold text-gray-500 tracking-wide">
            INVOICE
          </h1>

          <div className="mt-4 text-sm space-y-1">
            <p>
              <span className="font-semibold">No:</span>{" "}
              {invoiceNo}
            </p>
            <p>
              <span className="font-semibold">Date:</span>{" "}
              {date}
            </p>
          </div>
        </div>
      </div>

      {/* BILL TO */}
      <div className="mb-8">
        <h3 className="bg-gray-200 px-3 py-2 font-semibold text-sm rounded">
          BILL TO
        </h3>

        <div className="mt-3 text-sm space-y-1">
          <p className="font-semibold text-base">
            {to.name || "Client Name"}
          </p>
          <p className="text-gray-600">
            {to.address || "Client Address"}
          </p>
          <p className="text-gray-600">
            {to.phone || "+91 XXXXXXXX"}
          </p>
        </div>
      </div>

      {/* TABLE */}
      <table className="w-full border border-gray-300 border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3 text-left">
              DESCRIPTION
            </th>
            <th className="border p-3 text-center w-20">
              QTY
            </th>
            <th className="border p-3 text-center w-28">
              PRICE
            </th>
            <th className="border p-3 text-center w-32">
              AMOUNT
            </th>
          </tr>
        </thead>

        <tbody>
          {items.length > 0 ? (
            items.map((item: Item, i: number) => (
              <tr key={i}>
                <td className="border p-3">
                  {item.description || "-"}
                </td>

                <td className="border p-3 text-center">
                  {item.quantity}
                </td>

                <td className="border p-3 text-center">
                  ₹{item.price.toFixed(2)}
                </td>

                <td className="border p-3 text-center font-medium">
                  ₹{(item.quantity * item.price).toFixed(2)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={4}
                className="text-center p-6 border text-gray-500"
              >
                No items added
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* TOTAL BOX */}
      <div className="flex justify-end mt-10">
        <div className="border border-gray-300 p-5 w-64 rounded">
          
          <div className="flex justify-between mb-2 text-sm">
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-2 text-sm">
            <span>Tax</span>
            <span>₹0.00</span>
          </div>

          <hr className="my-2" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <p className="text-center mt-16 text-xs text-gray-400">
        Thank you for your business!
      </p>
    </div>
  );
}