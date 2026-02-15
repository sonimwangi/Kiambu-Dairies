<script>
    // DATA MODEL
    const products = [
        { id: 1, name: "Fresh Whole Milk", farmer: "Mwara Farm", price: 70, unit: "Litre", img: "https://images.unsplash.com/photo-1550583724-125581cc255b?w=400" },
        { id: 2, name: "Greek Yogurt", farmer: "Kiambu Central", price: 150, unit: "500g", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400" },
        { id: 3, name: "Premium Ghee", farmer: "Highland Dairy", price: 800, unit: "kg", img: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400" }
    ];

    let milkRecords = [
        { date: '2025-03-10', cow: 'Friesian-01', amount: 12, status: 'Approved' },
        { date: '2025-03-09', cow: 'Ayrshire-05', amount: 8, status: 'Approved' }
    ];

    // UI NAVIGATION
    function showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
        // Show target section
        document.getElementById(`${sectionId}-section`).classList.remove('hidden');
        
        // Optional: Update Nav UI (if you add IDs to your buttons)
        console.log(`Switched to ${sectionId}`);
    }

    // RENDER MARKETPLACE
    function renderMarketplace() {
        const grid = document.getElementById('product-grid');
        grid.innerHTML = products.map(p => `
            <div class="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg transition-all duration-300">
                <img src="${p.img}" class="w-full h-48 object-cover">
                <div class="p-5">
                    <h4 class="text-xl font-bold text-gray-800">${p.name}</h4>
                    <p class="text-sm text-gray-500 italic">Supplier: ${p.farmer}</p>
                    <div class="mt-4 flex justify-between items-center">
                        <span class="text-lg font-bold text-green-700">Ksh ${p.price} / ${p.unit}</span>
                        <button onclick="alert('Added to cart!')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition">Buy Now</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // RENDER RECORDS
    function renderRecords() {
        const tbody = document.getElementById('records-table-body');
        if (milkRecords.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" class="p-4 text-center text-gray-500">No records found</td></tr>`;
            return;
        }
        tbody.innerHTML = milkRecords.map(r => `
            <tr class="border-b hover:bg-gray-50 transition">
                <td class="p-4 font-medium">${r.date}</td>
                <td class="p-4 text-gray-600">${r.cow}</td>
                <td class="p-4 font-bold text-blue-600">${r.amount} L</td>
                <td class="p-4">
                    <span class="${r.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} px-2 py-1 rounded text-xs font-bold">
                        ${r.status}
                    </span>
                </td>
            </tr>
        `).join('');
    }

    // HANDLE NEW RECORD
    document.getElementById('milk-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateInput = document.getElementById('milk-date').value;
        const amountInput = document.getElementById('milk-amount').value;
        const cowInput = document.getElementById('cow-id').value;

        const newRecord = {
            date: dateInput || new Date().toISOString().split('T')[0], // Fallback to today
            amount: amountInput,
            cow: cowInput,
            status: 'Pending'
        };

        milkRecords.unshift(newRecord); // Add to start of list
        renderRecords(); // Refresh table
        e.target.reset(); // Clear form
        
        // Feedback
        const btn = e.target.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = "Saved!";
        btn.classList.replace('bg-green-600', 'bg-gray-800');
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.replace('bg-gray-800', 'bg-green-600');
        }, 2000);
    });

    // INITIALIZE ON LOAD
    window.onload = () => {
        renderMarketplace();
        renderRecords();
    };
</script>