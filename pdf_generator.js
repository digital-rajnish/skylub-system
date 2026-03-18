function downloadQuotationPDF() {
    const clientName = document.getElementById('client-select').value;
    const quotationNum = document.getElementById('quotation-num').value;
    const date = document.getElementById('issue-date').value;
    const terms = document.getElementById('terms').value;

    const items = [];
    document.querySelectorAll('.item-row').forEach(row => {
        items.push({
            name: row.querySelector('.item-name').value,
            description: row.querySelector('.item-description').value,
            qty: row.querySelector('.item-qty').value,
            rate: row.querySelector('.item-rate').value,
            tax: row.querySelector('.item-tax').value,
            total: row.querySelector('.item-total').innerText.replace('₹', '').replace(',', '')
        });
    });

    // Format items as table rows
    const itemRows = items.map((item, index) => `
        <tr>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${index + 1}</td>
            <td style="border: 1px solid #000; padding: 5px;">
                <div style="font-weight: bold;">${item.name}</div>
                <div style="white-space: pre-wrap; font-size: 10px; color: #333;">${item.description}</div>
            </td>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">84138190</td> <!-- Placeholder HSN -->
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${item.tax}</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${item.qty} Nos</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: right;">${item.rate}</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">${item.total}=00</td>
        </tr>
    `).join('');

    const subtotal = items.reduce((sum, item) => sum + parseFloat(item.total), 0);
    // In sample.pdf, it seems total is calculated as qty * rate * (1 + tax/100) or similar.
    // Let's just use the totals from the UI.

    const template = getPDFTemplate({
        title: 'Quotation',
        clientName,
        docNum: quotationNum,
        date,
        items,
        subtotal,
        terms
    });

    const opt = {
        margin: 0,
        filename: `Quotation_${quotationNum}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().from(template).set(opt).save();
}

function downloadInvoicePDF() {
    const clientName = document.getElementById('client-select-inv').value;
    const invoiceNum = document.getElementById('invoice-num').value;
    const date = document.getElementById('issue-date-inv').value;
    const notes = document.getElementById('notes-inv').value;

    const items = [];
    document.querySelectorAll('.item-row-inv').forEach(row => {
        items.push({
            name: row.querySelector('.item-name-inv').value,
            description: row.querySelector('.item-description-inv').value,
            qty: row.querySelector('.item-qty-inv').value,
            rate: row.querySelector('.item-rate-inv').value,
            tax: row.querySelector('.item-tax-inv').value,
            total: row.querySelector('.item-total-inv').innerText.replace('₹', '').replace(',', '')
        });
    });

    const subtotal = items.reduce((sum, item) => sum + parseFloat(item.total), 0);

    const template = getPDFTemplate({
        title: 'Invoice',
        clientName,
        docNum: invoiceNum,
        date,
        items,
        subtotal,
        terms: notes
    });

    const opt = {
        margin: 0,
        filename: `Invoice_${invoiceNum}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().from(template).set(opt).save();
}

function getPDFTemplate({ title, clientName, docNum, date, items, subtotal, terms }) {
    const itemRows = items.map((item, index) => `
        <tr>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${index + 1}</td>
            <td style="border: 1px solid #000; padding: 5px;">
                <div style="font-weight: bold;">${item.name}</div>
                <div style="white-space: pre-wrap; font-size: 10px; color: #333;">${item.description}</div>
            </td>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">84138190</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${item.tax}</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: center;">${item.qty} Nos</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: right;">${item.rate}</td>
            <td style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">${parseFloat(item.total).toFixed(2)}=00</td>
        </tr>
    `).join('');

    return `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #000; background: #fff; width: 800px; margin: auto;">
            <!-- Header -->
            <div style="display: flex; justify-content: space-between; align-items: start; border-bottom: 2px solid #dd343a; padding-bottom: 5px;">
                <div style="text-align: left;">
                    <div style="font-size: 28px; font-weight: 900; color: #2497d3; letter-spacing: 1px; margin-bottom: -5px;">SKYLUB</div>
                    <div style="font-size: 28px; font-weight: 900; color: #2497d3; letter-spacing: 1px;">SYSTEM</div>
                </div>
                <div style="text-align: right; flex: 1;">
                    <div style="font-size: 32px; font-weight: bold; color: #3856a3; font-family: 'Times New Roman', serif;">MANUFACTURERS Of LUB</div>
                    <div style="font-size: 18px; font-weight: bold; text-decoration: underline; margin-top: 5px;">Centralised Lubrication System</div>
                </div>
            </div>
            
            <!-- Address and Contact -->
            <div style="text-align: center; font-size: 11px; margin-top: 5px; line-height: 1.4;">
                Dhankawade Patil Town Ship, Sr.no.22, Shop No 28,29 ,30 <br>
                Pune – Satara Road, Balaji Nagar, Dhankawadi. Pune –411043 <br>
                <span style="font-weight: bold;">Email:-</span>s.sun1008@rediffmail.com <span style="margin-left: 20px; font-weight: bold;">Mobile#</span>9822109092, <span style="font-weight: bold;">TelFax:-</span>020-24378336 <br>
                <span style="font-weight: bold; color: #0000ee; text-decoration: underline;">Web:-www.skylubsystem.com</span> <span style="margin-left: 20px; font-weight: bold;">Tel:-</span>02065261127
            </div>

            <!-- Title -->
            <div style="text-align: center; font-size: 20px; font-weight: bold; text-decoration: underline; margin: 15px 0;">${title}</div>

            <!-- Details Table -->
            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; font-size: 12px; margin-bottom: 0;">
                <tr>
                    <td style="width: 50%; border: 1px solid #000; padding: 10px; vertical-align: top;">
                        <span style="font-weight: bold;">To,</span><br>
                        <div style="font-weight: bold; font-size: 14px;">${clientName}</div>
                        <div>Plot No. 83A/83B, Phase 1,</div>
                        <div>GIDC, NH-48, Vapi, Valsad 396195,</div>
                        <div>Gujarat, India</div>
                    </td>
                    <td style="width: 50%; border: 1px solid #000; padding: 10px; vertical-align: top;">
                        <div style="margin-bottom: 10px;">Kindly Attn: -Sajan Patel</div>
                        <div style="margin-bottom: 10px;">${title} No-${docNum}</div>
                        <div style="margin-bottom: 10px;">Your Ref:</div>
                        <div>Date-${date}</div>
                    </td>
                </tr>
            </table>

            <!-- Item Table -->
            <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; font-size: 11px;">
                <thead>
                    <tr style="background: #fff;">
                        <th style="border: 1px solid #000; padding: 5px; width: 40px;">Sr. No.</th>
                        <th style="border: 1px solid #000; padding: 5px; text-align: left;">Description</th>
                        <th style="border: 1px solid #000; padding: 5px; width: 70px;">HSNCODE</th>
                        <th style="border: 1px solid #000; padding: 5px; width: 40px;">GST%</th>
                        <th style="border: 1px solid #000; padding: 5px; width: 60px;">QTY</th>
                        <th style="border: 1px solid #000; padding: 5px; width: 80px;">UNIT RATE</th>
                        <th style="border: 1px solid #000; padding: 5px; width: 100px;">TOTAL AMOUNT</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemRows}
                    <tr>
                        <td colspan="6" style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">Total Amt</td>
                        <td style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">${subtotal.toFixed(2)}=00</td>
                    </tr>
                    <tr>
                        <td colspan="6" style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">Discount: 0 %</td>
                        <td style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">0.00=00</td>
                    </tr>
                    <tr>
                        <td colspan="6" style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold;">Grand Total</td>
                        <td style="border: 1px solid #000; padding: 5px; text-align: right; font-weight: bold; background: #eee;">${subtotal.toFixed(2)}=00</td>
                    </tr>
                </tbody>
            </table>

            <div style="margin-top: 15px; font-size: 12px; font-weight: bold; text-decoration: underline;">
                Note: Additional material will be charged as actual.
            </div>

            <!-- Terms -->
            <div style="margin-top: 15px;">
                <div style="font-size: 14px; font-weight: bold; text-decoration: underline; margin-bottom: 10px;">Terms & Conditions</div>
                <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; font-size: 11px;">
                    <tr>
                        <td style="width: 50%; border: 1px solid #000; padding: 5px; vertical-align: top;">
                            <div style="white-space: pre-wrap;">${terms}</div>
                        </td>
                        <td style="width: 25%; border: 1px solid #000; padding: 5px; vertical-align: top;">
                            <div>GST:-18%</div>
                            <div style="margin-top: 10px;">OCTROI:-TOYOU’REA/C</div>
                            <div style="margin-top: 10px;">VALIDITY:-30DAYS</div>
                        </td>
                        <td style="width: 25%; border: 1px solid #000; padding: 5px; vertical-align: top; text-align: center;">
                            <div style="font-weight: bold;">FOR,</div>
                            <div style="font-weight: bold; margin-top: 10px;">SKYLUBSYSTEM</div>
                            <div style="margin-top: 40px; font-weight: bold;">PROPRIETOR</div>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    `;
}
