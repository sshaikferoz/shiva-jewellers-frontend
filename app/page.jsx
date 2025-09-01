'use client';
import React, { useState, useRef } from 'react';
import { Download, Share2, Plus, Trash2, Calculator } from 'lucide-react';

const InvoiceApp = () => {
  const invoiceRef = useRef();

  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: '4',
    invoiceDate: '01/09/2025',
    dueDate: '08/09/2025',

    // Shop Info
    shopName: 'Shiva jewellers',
    shopPhone: '7207200907',

    // Customer Info
    customerName: 'Charan',
    customerMobile: '8500792376',

    // Items
    items: [
      {
        id: 1,
        no: 1,
        itemName: 'Chain',
        grams: 10,
        percentage: 10,
        qty: '1 PCS',
        rate: '1,05,000',
        total: '1,05,000',
      },
    ],

    subtotal: '1,05,000',
    totalAmount: '1,05,000',
    receivedAmount: '0',
    totalInWords: 'One Lakh Five Thousand Rupees',
  });

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      no: invoiceData.items.length + 1,
      itemName: '',
      grams: '',
      percentage: '',
      qty: '',
      rate: '',
      total: '',
    };
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, newItem],
    });
  };

  const removeItem = (id) => {
    const updatedItems = invoiceData.items.filter((item) => item.id !== id);
    // Renumber items
    const renumberedItems = updatedItems.map((item, index) => ({
      ...item,
      no: index + 1,
    }));
    setInvoiceData({
      ...invoiceData,
      items: renumberedItems,
    });
  };

  const updateItem = (id, field, value) => {
    const updatedItems = invoiceData.items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });

    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
    });
  };

  const updateField = (field, value) => {
    setInvoiceData({
      ...invoiceData,
      [field]: value,
    });
  };

  const generatePDF = () => {
    const printWindow = window.open('', '', 'width=800,height=600');
    const invoiceHTML = invoiceRef.current.innerHTML;

    printWindow.document.write(`
      <html>
        <head>
          <title>Bill of Supply ${invoiceData.invoiceNumber}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 0; 
              padding: 20px; 
              background: #f9f9f9;
            }
            .bill-container { 
              max-width: 800px; 
              margin: 0 auto; 
              background: white;
              border: 3px solid #d4af37;
              position: relative;
            }
            .corner-decoration {
              position: absolute;
              width: 20px;
              height: 20px;
              border: 2px solid #d4af37;
            }
            .corner-tl { top: -3px; left: -3px; border-right: none; border-bottom: none; }
            .corner-tr { top: -3px; right: -3px; border-left: none; border-bottom: none; }
            .corner-bl { bottom: -3px; left: -3px; border-right: none; border-top: none; }
            .corner-br { bottom: -3px; right: -3px; border-left: none; border-top: none; }
            
            .header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 20px 30px;
              border-bottom: 2px solid #d4af37;
              background: #fefdf8;
            }
            .company-name {
              font-size: 32px;
              font-weight: bold;
              color: #333;
              margin: 0;
            }
            .phone {
              color: #666;
              font-size: 14px;
              margin-top: 5px;
            }
            .bill-type {
              font-size: 20px;
              font-weight: bold;
              color: #333;
            }
            
            .invoice-details {
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
              padding: 15px 30px;
              border-bottom: 1px solid #d4af37;
              gap: 20px;
            }
            .detail-group {
              font-size: 14px;
            }
            .detail-label {
              font-weight: bold;
              color: #333;
            }
            
            .bill-to {
              padding: 15px 30px;
              border-bottom: 1px solid #d4af37;
            }
            .bill-to-title {
              font-weight: bold;
              margin-bottom: 10px;
              color: #333;
            }
            
            .items-table {
              width: 100%;
              border-collapse: collapse;
            }
            .items-table th {
              background: #f8f6f0;
              padding: 12px 8px;
              text-align: center;
              border: 1px solid #d4af37;
              font-weight: bold;
              font-size: 14px;
            }
            .items-table td {
              padding: 12px 8px;
              text-align: center;
              border: 1px solid #d4af37;
              font-size: 14px;
            }
            
            .bottom-section {
              display: grid;
              grid-template-columns: 1fr 300px;
              border-top: 2px solid #d4af37;
            }
            .terms-section {
              padding: 20px 30px;
              border-right: 1px solid #d4af37;
            }
            .terms-title {
              font-weight: bold;
              margin-bottom: 10px;
              color: #333;
            }
            .terms-content {
              font-size: 12px;
              line-height: 1.4;
              color: #666;
            }
            
            .totals-section {
              padding: 20px;
            }
            .subtotal-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #ddd;
              margin-bottom: 15px;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              font-weight: bold;
            }
            .received-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              margin-top: 10px;
            }
            .total-words {
              margin-top: 15px;
              padding-top: 15px;
              border-top: 1px solid #ddd;
              font-size: 12px;
            }
            
            @media print { 
              body { print-color-adjust: exact; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>${invoiceHTML}</body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  const shareInvoice = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Bill of Supply ${invoiceData.invoiceNumber}`,
          text: `Bill from ${invoiceData.shopName}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(
        `Bill of Supply ${invoiceData.invoiceNumber} from ${invoiceData.shopName}`
      );
      alert('Bill details copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Action Buttons */}
        <div className="flex gap-4 mb-6 justify-center no-print">
          <button
            onClick={generatePDF}
            className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-medium"
          >
            <Download size={20} />
            Download PDF
          </button>
          <button
            onClick={shareInvoice}
            className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <Share2 size={20} />
            Share Bill
          </button>
          <button
            onClick={addItem}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus size={20} />
            Add Item
          </button>
        </div>

        {/* Invoice Container */}
        <div className="bill-container bg-white relative border-4 border-yellow-600 shadow-2xl">
          {/* Decorative Corners */}
          <div className="corner-decoration corner-tl absolute top-[-4px] left-[-4px] w-6 h-6 border-2 border-yellow-600 border-r-0 border-b-0"></div>
          <div className="corner-decoration corner-tr absolute top-[-4px] right-[-4px] w-6 h-6 border-2 border-yellow-600 border-l-0 border-b-0"></div>
          <div className="corner-decoration corner-bl absolute bottom-[-4px] left-[-4px] w-6 h-6 border-2 border-yellow-600 border-r-0 border-t-0"></div>
          <div className="corner-decoration corner-br absolute bottom-[-4px] right-[-4px] w-6 h-6 border-2 border-yellow-600 border-l-0 border-t-0"></div>

          <div ref={invoiceRef}>
            {/* Header */}
            <div className="header flex justify-between items-center p-6 border-b-2 border-yellow-600 bg-yellow-50">
              <div>
                <h1 className="company-name text-3xl font-bold text-gray-800">
                  <input
                    type="text"
                    value={invoiceData.shopName}
                    onChange={(e) => updateField('shopName', e.target.value)}
                    className="border-none outline-none bg-transparent text-3xl font-bold w-full"
                  />
                </h1>
                <div className="phone text-gray-600 mt-1">
                  📞{' '}
                  <input
                    type="text"
                    value={invoiceData.shopPhone}
                    onChange={(e) => updateField('shopPhone', e.target.value)}
                    className="border-none outline-none bg-transparent"
                  />
                </div>
              </div>
              <div className="bill-type text-xl font-bold text-gray-800">
                BILL OF SUPPLY
              </div>
            </div>

            {/* Invoice Details */}
            <div className="invoice-details grid grid-cols-3 gap-6 p-4 border-b border-yellow-600">
              <div>
                <div className="font-bold text-gray-700">Invoice No.</div>
                <input
                  type="text"
                  value={invoiceData.invoiceNumber}
                  onChange={(e) => updateField('invoiceNumber', e.target.value)}
                  className="border-none outline-none bg-transparent w-full mt-1"
                />
              </div>
              <div>
                <div className="font-bold text-gray-700">Invoice Date</div>
                <input
                  type="text"
                  value={invoiceData.invoiceDate}
                  onChange={(e) => updateField('invoiceDate', e.target.value)}
                  className="border-none outline-none bg-transparent w-full mt-1"
                />
              </div>
              <div>
                <div className="font-bold text-gray-700">Due Date</div>
                <input
                  type="text"
                  value={invoiceData.dueDate}
                  onChange={(e) => updateField('dueDate', e.target.value)}
                  className="border-none outline-none bg-transparent w-full mt-1"
                />
              </div>
            </div>

            {/* Bill To */}
            <div className="bill-to p-4 border-b border-yellow-600">
              <div className="font-bold text-gray-700 mb-2">Bill To</div>
              <div className="mb-1">
                <input
                  type="text"
                  value={invoiceData.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  className="border-none outline-none bg-transparent font-medium"
                  placeholder="Customer Name"
                />
              </div>
              <div className="text-gray-600">
                Mobile:{' '}
                <input
                  type="text"
                  value={invoiceData.customerMobile}
                  onChange={(e) =>
                    updateField('customerMobile', e.target.value)
                  }
                  className="border-none outline-none bg-transparent"
                  placeholder="Mobile Number"
                />
              </div>
            </div>

            {/* Items Table */}
            <table className="items-table w-full border-collapse">
              <thead>
                <tr className="bg-yellow-50">
                  <th className="p-3 border border-yellow-600 font-bold">No</th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    Items
                  </th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    GRAMS
                  </th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    PERCENTAGE
                  </th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    Qty.
                  </th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    Rate
                  </th>
                  <th className="p-3 border border-yellow-600 font-bold">
                    Total
                  </th>
                  <th className="p-2 border border-yellow-600 no-print"></th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 border border-yellow-600 text-center font-medium">
                      {item.no}
                    </td>
                    <td className="p-3 border border-yellow-600">
                      <input
                        type="text"
                        value={item.itemName}
                        onChange={(e) =>
                          updateItem(item.id, 'itemName', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full"
                        placeholder="Item name"
                      />
                    </td>
                    <td className="p-3 border border-yellow-600 text-center">
                      <input
                        type="text"
                        value={item.grams}
                        onChange={(e) =>
                          updateItem(item.id, 'grams', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full text-center"
                        placeholder="0"
                      />
                    </td>
                    <td className="p-3 border border-yellow-600 text-center">
                      <input
                        type="text"
                        value={item.percentage}
                        onChange={(e) =>
                          updateItem(item.id, 'percentage', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full text-center"
                        placeholder="0%"
                      />
                    </td>
                    <td className="p-3 border border-yellow-600 text-center">
                      <input
                        type="text"
                        value={item.qty}
                        onChange={(e) =>
                          updateItem(item.id, 'qty', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full text-center"
                        placeholder="1 PCS"
                      />
                    </td>
                    <td className="p-3 border border-yellow-600 text-center">
                      <input
                        type="text"
                        value={item.rate}
                        onChange={(e) =>
                          updateItem(item.id, 'rate', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full text-center"
                        placeholder="0"
                      />
                    </td>
                    <td className="p-3 border border-yellow-600 text-center font-medium">
                      <input
                        type="text"
                        value={item.total}
                        onChange={(e) =>
                          updateItem(item.id, 'total', e.target.value)
                        }
                        className="border-none outline-none bg-transparent w-full text-center"
                        placeholder="0"
                      />
                    </td>
                    <td className="p-2 border border-yellow-600 text-center no-print">
                      {invoiceData.items.length > 1 && (
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {/* Empty rows for spacing */}
                {Array.from({
                  length: Math.max(0, 8 - invoiceData.items.length),
                }).map((_, index) => (
                  <tr key={`empty-${index}`}>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600">&nbsp;</td>
                    <td className="p-4 border border-yellow-600 no-print">
                      &nbsp;
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Bottom Section */}
            <div className="bottom-section grid grid-cols-1 lg:grid-cols-2 border-t-2 border-yellow-600">
              {/* Terms & Conditions */}
              <div className="terms-section p-6 border-r border-yellow-600">
                <div className="font-bold text-gray-700 mb-3">
                  Terms & Conditions
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>
                    1. Goods once sold will not be taken back or exchanged
                  </div>
                  <div>
                    2. All disputes are subject to [ENTER_YOUR_CITY_NAME]
                    jurisdiction only
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-bold">SUBTOTAL</span>
                    <div className="flex items-center gap-2">
                      <span>1</span>
                      <span>₹ </span>
                      <input
                        type="text"
                        value={invoiceData.subtotal}
                        onChange={(e) =>
                          updateField('subtotal', e.target.value)
                        }
                        className="border-none outline-none bg-transparent text-right w-20"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Totals Section */}
              <div className="totals-section p-6">
                <div className="total-row flex justify-between py-2 text-lg font-bold">
                  <span>Total Amount</span>
                  <div className="flex items-center gap-1">
                    <span>₹ </span>
                    <input
                      type="text"
                      value={invoiceData.totalAmount}
                      onChange={(e) =>
                        updateField('totalAmount', e.target.value)
                      }
                      className="border-none outline-none bg-transparent text-right font-bold w-24"
                    />
                  </div>
                </div>

                <div className="received-row flex justify-between py-2 mt-4">
                  <span>Received Amount</span>
                  <div className="flex items-center gap-1">
                    <span>₹ </span>
                    <input
                      type="text"
                      value={invoiceData.receivedAmount}
                      onChange={(e) =>
                        updateField('receivedAmount', e.target.value)
                      }
                      className="border-none outline-none bg-transparent text-right w-20"
                    />
                  </div>
                </div>

                <div className="total-words mt-6 pt-4 border-t border-gray-200">
                  <div className="font-bold text-sm mb-2">
                    Total Amount (in words)
                  </div>
                  <textarea
                    value={invoiceData.totalInWords}
                    onChange={(e) =>
                      updateField('totalInWords', e.target.value)
                    }
                    className="border-none outline-none bg-transparent w-full text-sm resize-none h-12"
                    placeholder="Amount in words"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceApp;
