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
        baseGrams: '10',
        wastagePercentage: '10',
        finalGrams: '11',
        ratePerGram: '9950',
        baseAmount: '109500',
        makingCharges: '1000',
        qty: '1 PCS',
        total: '110500',
      },
    ],

    subtotal: '110500',
    totalAmount: '110500',
    receivedAmount: '0',
    totalInWords: 'One Lakh Ten Thousand Five Hundred Rupees',
  });

  // Function to convert number to Indian currency format
  const formatIndianCurrency = (num) => {
    const numStr = num.toString();
    const lastThree = numStr.substring(numStr.length - 3);
    const otherNumbers = numStr.substring(0, numStr.length - 3);
    if (otherNumbers !== '') {
      return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
    } else {
      return lastThree;
    }
  };

  // Function to calculate item total
  const calculateItemTotal = (item) => {
    const baseGrams = parseFloat(item.baseGrams) || 0;
    const wastagePercentage = parseFloat(item.wastagePercentage) || 0;
    const ratePerGram = parseFloat(item.ratePerGram) || 0;
    const makingCharges = parseFloat(item.makingCharges) || 0;

    // Calculate final grams with wastage
    const finalGrams = baseGrams + (baseGrams * wastagePercentage / 100);
    
    // Calculate base amount
    const baseAmount = finalGrams * ratePerGram;
    
    // Calculate total
    const total = baseAmount + makingCharges;

    return {
      finalGrams: finalGrams.toFixed(2),
      baseAmount: Math.round(baseAmount),
      total: Math.round(total)
    };
  };

  // Function to calculate overall totals
  const calculateOverallTotal = (items) => {
    const subtotal = items.reduce((sum, item) => {
      return sum + (parseInt(item.total.replace(/,/g, '')) || 0);
    }, 0);
    
    return {
      subtotal: formatIndianCurrency(subtotal),
      totalAmount: formatIndianCurrency(subtotal)
    };
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      no: invoiceData.items.length + 1,
      itemName: '',
      baseGrams: '',
      wastagePercentage: '',
      finalGrams: '',
      ratePerGram: '',
      baseAmount: '',
      makingCharges: '',
      qty: '1 PCS',
      total: '',
    };
    
    const updatedItems = [...invoiceData.items, newItem];
    const totals = calculateOverallTotal(updatedItems);
    
    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
      ...totals
    });
  };

  const removeItem = (id) => {
    const updatedItems = invoiceData.items.filter((item) => item.id !== id);
    // Renumber items
    const renumberedItems = updatedItems.map((item, index) => ({
      ...item,
      no: index + 1,
    }));
    
    const totals = calculateOverallTotal(renumberedItems);
    
    setInvoiceData({
      ...invoiceData,
      items: renumberedItems,
      ...totals
    });
  };

  const updateItem = (id, field, value) => {
    const updatedItems = invoiceData.items.map((item) => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // If updating calculation fields, recalculate
        if (['baseGrams', 'wastagePercentage', 'ratePerGram', 'makingCharges'].includes(field)) {
          const calculations = calculateItemTotal(updatedItem);
          updatedItem.finalGrams = calculations.finalGrams;
          updatedItem.baseAmount = formatIndianCurrency(calculations.baseAmount);
          updatedItem.total = formatIndianCurrency(calculations.total);
        }
        
        return updatedItem;
      }
      return item;
    });
    
    const totals = calculateOverallTotal(updatedItems);
    
    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
      ...totals
    });
  };

  const updateField = (field, value) => {
    setInvoiceData({
      ...invoiceData,
      [field]: value,
    });
  };

  const generatePDF = async () => {
    // Load jsPDF dynamically
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    document.head.appendChild(script);
    
    script.onload = () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF('p', 'mm', 'a4');
      
      // Set font
      doc.setFont('helvetica');
      
      // Add border
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(2);
      doc.rect(10, 10, 190, 277);
      
      // Header
      doc.setFontSize(24);
      doc.setTextColor(51, 51, 51);
      doc.text(invoiceData.shopName, 15, 30);
      
      doc.setFontSize(12);
      doc.text(`📞 ${invoiceData.shopPhone}`, 15, 38);
      
      // Bill of Supply title
      doc.setFontSize(18);
      doc.text('BILL OF SUPPLY', 140, 30);
      
      // Line separator
      doc.setDrawColor(212, 175, 55);
      doc.line(15, 45, 195, 45);
      
      // Invoice details
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text('Invoice No.', 15, 55);
      doc.text(invoiceData.invoiceNumber, 15, 62);
      
      doc.text('Invoice Date', 70, 55);
      doc.text(invoiceData.invoiceDate, 70, 62);
      
      doc.text('Due Date', 125, 55);
      doc.text(invoiceData.dueDate, 125, 62);
      
      // Line separator
      doc.line(15, 68, 195, 68);
      
      // Bill To
      doc.setFontSize(12);
      doc.text('Bill To', 15, 78);
      doc.text(invoiceData.customerName, 15, 85);
      doc.setFontSize(10);
      doc.text(`Mobile: ${invoiceData.customerMobile}`, 15, 92);
      
      // Line separator
      doc.line(15, 98, 195, 98);
      
      // Table header
      let yPos = 108;
      doc.setFillColor(248, 246, 240);
      doc.rect(15, yPos - 5, 180, 8, 'F');
      
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('No', 18, yPos);
      doc.text('Items', 35, yPos);
      doc.text('Base G', 70, yPos);
      doc.text('W%', 85, yPos);
      doc.text('Final G', 100, yPos);
      doc.text('Rate/G', 120, yPos);
      doc.text('Base Amt', 140, yPos);
      doc.text('Making', 160, yPos);
      doc.text('Total', 180, yPos);
      
      // Table rows
      yPos += 10;
      invoiceData.items.forEach((item, index) => {
        if (yPos > 220) return; // Prevent overflow
        
        doc.text(item.no.toString(), 18, yPos);
        doc.text(item.itemName || '', 35, yPos);
        doc.text(item.baseGrams || '', 70, yPos);
        doc.text(item.wastagePercentage || '', 85, yPos);
        doc.text(item.finalGrams || '', 100, yPos);
        doc.text(item.ratePerGram || '', 120, yPos);
        doc.text(item.baseAmount || '', 140, yPos);
        doc.text(item.makingCharges || '', 160, yPos);
        doc.text(item.total || '', 180, yPos);
        
        yPos += 8;
      });
      
      // Bottom section
      const bottomY = 240;
      doc.line(15, bottomY, 195, bottomY);
      
      // Terms
      doc.setFontSize(10);
      doc.text('Terms & Conditions', 15, bottomY + 10);
      doc.setFontSize(8);
      doc.text('1. Goods once sold will not be taken back or exchanged', 15, bottomY + 18);
      doc.text('2. All disputes are subject to jurisdiction only', 15, bottomY + 25);
      
      // Totals
      doc.setFontSize(11);
      doc.text('Total Amount:', 140, bottomY + 10);
      doc.text(`₹ ${invoiceData.totalAmount}`, 170, bottomY + 10);
      
      doc.text('Received Amount:', 140, bottomY + 18);
      doc.text(`₹ ${invoiceData.receivedAmount}`, 170, bottomY + 18);
      
      doc.setFontSize(9);
      doc.text('Total Amount (in words):', 140, bottomY + 28);
      doc.text(invoiceData.totalInWords, 140, bottomY + 35);
      
      // Save PDF
      doc.save(`Bill_of_Supply_${invoiceData.invoiceNumber}.pdf`);
    };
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
      <div className="max-w-6xl mx-auto">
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
          <div className="absolute top-[-4px] left-[-4px] w-6 h-6 border-2 border-yellow-600 border-r-0 border-b-0"></div>
          <div className="absolute top-[-4px] right-[-4px] w-6 h-6 border-2 border-yellow-600 border-l-0 border-b-0"></div>
          <div className="absolute bottom-[-4px] left-[-4px] w-6 h-6 border-2 border-yellow-600 border-r-0 border-t-0"></div>
          <div className="absolute bottom-[-4px] right-[-4px] w-6 h-6 border-2 border-yellow-600 border-l-0 border-t-0"></div>

          <div ref={invoiceRef}>
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b-2 border-yellow-600 bg-yellow-50">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  <input
                    type="text"
                    value={invoiceData.shopName}
                    onChange={(e) => updateField('shopName', e.target.value)}
                    className="border-none outline-none bg-transparent text-3xl font-bold w-full"
                  />
                </h1>
                <div className="text-gray-600 mt-1">
                  📞{' '}
                  <input
                    type="text"
                    value={invoiceData.shopPhone}
                    onChange={(e) => updateField('shopPhone', e.target.value)}
                    className="border-none outline-none bg-transparent"
                  />
                </div>
              </div>
              <div className="text-xl font-bold text-gray-800">
                BILL OF SUPPLY
              </div>
            </div>

            {/* Invoice Details */}
            <div className="grid grid-cols-3 gap-6 p-4 border-b border-yellow-600">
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
            <div className="p-4 border-b border-yellow-600">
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
                  onChange={(e) => updateField('customerMobile', e.target.value)}
                  className="border-none outline-none bg-transparent"
                  placeholder="Mobile Number"
                />
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-yellow-50">
                    <th className="p-2 border border-yellow-600 font-bold text-xs">No</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Items</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Base Grams</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Wastage %</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Final Grams</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Rate/Gram</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Base Amount</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Making Charges</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Qty.</th>
                    <th className="p-2 border border-yellow-600 font-bold text-xs">Total</th>
                    <th className="p-1 border border-yellow-600 no-print text-xs"></th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item) => (
                    <tr key={item.id}>
                      <td className="p-2 border border-yellow-600 text-center font-medium text-sm">
                        {item.no}
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="text"
                          value={item.itemName}
                          onChange={(e) => updateItem(item.id, 'itemName', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-sm"
                          placeholder="Item name"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="number"
                          value={item.baseGrams}
                          onChange={(e) => updateItem(item.id, 'baseGrams', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-center text-sm"
                          placeholder="0"
                          step="0.01"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="number"
                          value={item.wastagePercentage}
                          onChange={(e) => updateItem(item.id, 'wastagePercentage', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-center text-sm"
                          placeholder="0"
                          step="0.1"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600 text-center font-medium text-sm bg-gray-50">
                        {item.finalGrams}
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="number"
                          value={item.ratePerGram}
                          onChange={(e) => updateItem(item.id, 'ratePerGram', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-center text-sm"
                          placeholder="0"
                          step="0.01"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600 text-center font-medium text-sm bg-gray-50">
                        ₹{item.baseAmount}
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="number"
                          value={item.makingCharges}
                          onChange={(e) => updateItem(item.id, 'makingCharges', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-center text-sm"
                          placeholder="0"
                          step="1"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600">
                        <input
                          type="text"
                          value={item.qty}
                          onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                          className="border-none outline-none bg-transparent w-full text-center text-sm"
                          placeholder="1 PCS"
                        />
                      </td>
                      <td className="p-2 border border-yellow-600 text-center font-bold text-sm bg-blue-50">
                        ₹{item.total}
                      </td>
                      <td className="p-1 border border-yellow-600 text-center no-print">
                        {invoiceData.items.length > 1 && (
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {/* Empty rows for spacing */}
                  {Array.from({ length: Math.max(0, 5 - invoiceData.items.length) }).map((_, index) => (
                    <tr key={`empty-${index}`}>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600">&nbsp;</td>
                      <td className="p-3 border border-yellow-600 no-print">&nbsp;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 border-t-2 border-yellow-600">
              {/* Terms & Conditions */}
              <div className="p-6 border-r border-yellow-600">
                <div className="font-bold text-gray-700 mb-3">Terms & Conditions</div>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>1. Goods once sold will not be taken back or exchanged</div>
                  <div>2. All disputes are subject to [ENTER_YOUR_CITY_NAME] jurisdiction only</div>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-bold">SUBTOTAL</span>
                    <div className="flex items-center gap-2">
                      <span>{invoiceData.items.length}</span>
                      <span>₹ {invoiceData.subtotal}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Totals Section */}
              <div className="p-6">
                <div className="flex justify-between py-2 text-lg font-bold">
                  <span>Total Amount</span>
                  <span>₹ {invoiceData.totalAmount}</span>
                </div>

                <div className="flex justify-between py-2 mt-4">
                  <span>Received Amount</span>
                  <div className="flex items-center gap-1">
                    <span>₹ </span>
                    <input
                      type="text"
                      value={invoiceData.receivedAmount}
                      onChange={(e) => updateField('receivedAmount', e.target.value)}
                      className="border-none outline-none bg-transparent text-right w-20"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="font-bold text-sm mb-2">Total Amount (in words)</div>
                  <textarea
                    value={invoiceData.totalInWords}
                    onChange={(e) => updateField('totalInWords', e.target.value)}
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