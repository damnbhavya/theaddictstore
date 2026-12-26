import React from "react"
import { HttpTypes } from "@medusajs/types"
import { convertToLocale } from "@lib/util/money"

type PrintableInvoiceProps = {
  order: HttpTypes.StoreOrder
  subtotal: number
  total: number
  discountTotal: number
  shippingTotal: number
  taxTotal: number
  paymentProviderTitle: string
}

export const PrintableInvoice: React.FC<PrintableInvoiceProps> = ({
  order,
  subtotal,
  total,
  discountTotal,
  shippingTotal,
  taxTotal,
  paymentProviderTitle,
}) => {
  const shippingAddress = order.shipping_address
  const shippingMethod = (order as any).shipping_methods?.[0]
  const formattedDate = new Date(order.created_at).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
  const invoiceNumber = `INV-${String(order.display_id || 1).padStart(5, "0")}`

  return (
    <div
      id="printable-invoice"
      className="hidden print:block theaddict-printable-invoice bg-white text-black font-sans w-full p-4 mx-auto"
      style={{
        maxWidth: "100%",
        boxSizing: "border-box",
        color: "#111111",
        backgroundColor: "#ffffff",
      }}
    >
      {/* ── HEADER ── */}
      <div className="flex justify-between items-start pb-4 border-b-2 border-black">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-black leading-none">
            THE ADDICT STORE
          </h1>
          <p className="text-[10px] font-mono tracking-widest text-neutral-600 uppercase mt-1">
            Contemporary Luxury Streetwear
          </p>
          <div className="text-[10px] text-neutral-600 leading-relaxed mt-2 font-mono">
            <p>The Addict Store Retail India Pvt. Ltd.</p>
            <p>DLF Cyber City, Sector 25, Gurgaon, Haryana — 122002</p>
            <p>
              GSTIN: 06AABCT4321M1Z8 &bull; Support: support@theaddict.store
            </p>
            <p>Web: www.theaddict.store</p>
          </div>
        </div>

        <div className="text-right flex flex-col items-end">
          <span className="text-xl font-bold uppercase tracking-wider text-black font-mono">
            TAX INVOICE
          </span>
          <div className="mt-2 border border-neutral-300 p-2.5 text-left text-[11px] font-mono leading-tight bg-neutral-50/50 min-w-[200px]">
            <div className="flex justify-between gap-4 py-0.5">
              <span className="text-neutral-500 uppercase">INVOICE NO:</span>
              <span className="font-bold text-black">{invoiceNumber}</span>
            </div>
            <div className="flex justify-between gap-4 py-0.5">
              <span className="text-neutral-500 uppercase">ORDER ID:</span>
              <span className="font-semibold text-black">#{order.display_id}</span>
            </div>
            <div className="flex justify-between gap-4 py-0.5">
              <span className="text-neutral-500 uppercase">DATE:</span>
              <span className="text-black">{formattedDate}</span>
            </div>
            <div className="flex justify-between gap-4 py-0.5">
              <span className="text-neutral-500 uppercase">PAYMENT:</span>
              <span className="font-bold text-emerald-700">
                {order.payment_status === "captured" ? "PAID IN FULL" : "AUTHORIZED"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── BUYER & LOGISTICS DETAILS (2 COLS) ── */}
      <div className="grid grid-cols-2 gap-4 my-4 text-xs">
        {/* Buyer info */}
        <div className="border border-neutral-300 p-3 bg-neutral-50/40">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-1.5 font-bold">
            BILLED & SHIPPED TO:
          </span>
          <p className="font-bold text-black uppercase text-[13px]">
            {shippingAddress?.first_name} {shippingAddress?.last_name}
          </p>
          <div className="text-neutral-700 text-[11px] leading-relaxed mt-1">
            <p>{shippingAddress?.address_1}</p>
            {shippingAddress?.address_2 && <p>{shippingAddress.address_2}</p>}
            <p>
              {shippingAddress?.city}, {shippingAddress?.province || ""}{" "}
              {shippingAddress?.postal_code}
            </p>
            <p className="uppercase">{shippingAddress?.country_code || "IN"}</p>
          </div>
          <div className="mt-2 pt-2 border-t border-neutral-200 text-[10px] font-mono text-neutral-600">
            {shippingAddress?.phone && <p>PHONE: {shippingAddress.phone}</p>}
            <p>EMAIL: {order.email}</p>
          </div>
        </div>

        {/* Dispatch & Order Info */}
        <div className="border border-neutral-300 p-3 bg-neutral-50/40">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-1.5 font-bold">
            DISPATCH & ORDER SPECS:
          </span>
          <div className="space-y-1.5 text-[11px] font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-500">DISPATCH METHOD:</span>
              <span className="font-medium text-black">
                {shippingMethod?.name || "Standard Pan-India Express"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">PAYMENT METHOD:</span>
              <span className="font-medium text-black">{paymentProviderTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">PLACE OF SUPPLY:</span>
              <span className="text-black">
                {shippingAddress?.province || "Haryana"} (State Code: 06)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">CURRENCY:</span>
              <span className="font-bold text-black">{order.currency_code.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">DELIVERY STATUS:</span>
              <span className="uppercase text-black font-semibold">
                {order.fulfillment_status ? order.fulfillment_status.replace(/_/g, " ") : "PROCESSING"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── LINE ITEMS TABLE ── */}
      <div className="my-3">
        <table className="w-full text-left text-xs border border-black border-collapse">
          <thead>
            <tr className="bg-neutral-900 text-white font-mono text-[10px] uppercase tracking-wider">
              <th className="p-2 border border-black w-8 text-center">#</th>
              <th className="p-2 border border-black">ITEM DESCRIPTION</th>
              <th className="p-2 border border-black">VARIANT / SPEC</th>
              <th className="p-2 border border-black text-center w-14">QTY</th>
              <th className="p-2 border border-black text-right w-24">RATE</th>
              <th className="p-2 border border-black text-right w-28">AMOUNT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {order.items?.map((item, idx) => {
              const itemTotal =
                typeof item.total === "number"
                  ? item.total
                  : item.unit_price * item.quantity

              return (
                <tr key={item.id} className={idx % 2 === 1 ? "bg-neutral-50/50" : "bg-white"}>
                  <td className="p-2 border border-neutral-300 font-mono text-[11px] text-center text-neutral-500">
                    {String(idx + 1).padStart(2, "0")}
                  </td>
                  <td className="p-2 border border-neutral-300">
                    <p className="font-bold uppercase text-black text-[11px]">
                      {item.product_title || item.title}
                    </p>
                    {item.variant_sku && (
                      <p className="text-[9px] font-mono text-neutral-500 mt-0.5">
                        SKU: {item.variant_sku}
                      </p>
                    )}
                  </td>
                  <td className="p-2 border border-neutral-300 font-mono text-[11px] text-neutral-700 uppercase">
                    {item.variant_title && item.variant_title !== "Default Variant"
                      ? item.variant_title
                      : "Standard"}
                  </td>
                  <td className="p-2 border border-neutral-300 font-mono text-[11px] text-center font-bold">
                    {item.quantity}
                  </td>
                  <td className="p-2 border border-neutral-300 font-mono text-[11px] text-right">
                    {convertToLocale({
                      amount: item.unit_price,
                      currency_code: order.currency_code,
                    })}
                  </td>
                  <td className="p-2 border border-neutral-300 font-mono text-[11px] text-right font-bold text-black">
                    {convertToLocale({
                      amount: itemTotal,
                      currency_code: order.currency_code,
                    })}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ── FINANCIAL SUMMARY & TERMS (2 COLS) ── */}
      <div className="grid grid-cols-12 gap-4 mt-3 pt-2">
        {/* Left: Terms & Signature (7 cols) */}
        <div className="col-span-7 flex flex-col justify-between text-[10px] text-neutral-600 font-mono leading-relaxed border border-neutral-300 p-3 bg-neutral-50/30">
          <div>
            <span className="font-bold text-black uppercase block mb-1 text-[11px]">
              TERMS & CONDITIONS:
            </span>
            <ul className="list-disc list-inside space-y-0.5 text-neutral-600">
              <li>Eligible for 7-day complimentary size exchange from delivery date.</li>
              <li>Garments must remain unworn, unaltered, and with original tags intact.</li>
              <li>Integrated Goods and Services Tax (IGST) charged as applicable.</li>
              <li>For returns, exchanges, or assistance: support@theaddict.store</li>
            </ul>
          </div>

          <div className="mt-4 pt-2 border-t border-neutral-200 flex justify-between items-end">
            <div>
              <p className="text-[9px] text-neutral-400">
                This is a computer-generated tax invoice. No signature required.
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-black uppercase text-[10px]">
                For THE ADDICT STORE RETAIL PVT. LTD.
              </p>
              <p className="text-[9px] text-neutral-500 italic mt-0.5">
                Authorised Signatory [Validated]
              </p>
            </div>
          </div>
        </div>

        {/* Right: Calculations Box (5 cols) */}
        <div className="col-span-5 border border-black p-3 bg-white text-xs font-mono">
          <div className="space-y-1.5 pb-2 border-b border-neutral-300">
            <div className="flex justify-between text-neutral-600">
              <span>SUBTOTAL:</span>
              <span className="font-medium text-black">
                {convertToLocale({
                  amount: subtotal,
                  currency_code: order.currency_code,
                })}
              </span>
            </div>

            {discountTotal > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>DISCOUNT:</span>
                <span>
                  -
                  {convertToLocale({
                    amount: discountTotal,
                    currency_code: order.currency_code,
                  })}
                </span>
              </div>
            )}

            <div className="flex justify-between text-neutral-600">
              <span>SHIPPING:</span>
              <span className="font-medium text-black">
                {shippingTotal === 0
                  ? "FREE"
                  : convertToLocale({
                      amount: shippingTotal,
                      currency_code: order.currency_code,
                    })}
              </span>
            </div>

            <div className="flex justify-between text-neutral-600">
              <span>TAXES (GST INCL):</span>
              <span className="font-medium text-black">
                {taxTotal === 0
                  ? "INCLUDED"
                  : convertToLocale({
                      amount: taxTotal,
                      currency_code: order.currency_code,
                    })}
              </span>
            </div>
          </div>

          <div className="pt-2 flex justify-between items-baseline">
            <span className="font-bold uppercase text-[11px] text-black">
              TOTAL PAID (INR):
            </span>
            <span className="text-base font-black text-black">
              {convertToLocale({
                amount: total,
                currency_code: order.currency_code,
              })}
            </span>
          </div>
        </div>
      </div>

      {/* ── FOOTER WATERMARK ── */}
      <div className="mt-4 pt-2 border-t border-neutral-300 text-center text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
        THE ADDICT STORE &bull; WWW.THEADDICT.STORE &bull; ALL RIGHTS RESERVED
      </div>
    </div>
  )
}

export default PrintableInvoice
