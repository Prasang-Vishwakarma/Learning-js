
    /* ========== Data ========== */
    const ROOMS = [
      { id: 'single', name: 'Single Room', price: 2000, desc: 'Cozy single room with all essentials', img: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=60' },
      { id: 'double', name: 'Double Room', price: 3500, desc: 'Comfortable double room with balcony', img: 'https://images.unsplash.com/photo-1560067174-8947b1b2a6b2?auto=format&fit=crop&w=1200&q=60' },
      { id: 'luxury', name: 'Luxury Suite', price: 7000, desc: 'Spacious suite with jacuzzi & lounge', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=60' }
    ];

    /* ====== slider ====== */
    const slidesEl = document.getElementById('slides');
    const slides = [...document.querySelectorAll('.slide')];
    const dotbar = document.getElementById('dotbar');
    let idx = 0;

    function createDots() {
      slides.forEach((_, i) => {
        const d = document.createElement('div'); d.className = 'dot'; d.dataset.i = i; dotbar.appendChild(d);
        d.addEventListener('click', () => { goto(i) });
      })
      dotbar.children[0].classList.add('active');
    }
    function goto(i) { idx = i; update(); }
    function update() {
      slidesEl.style.transform = `translateX(${-idx * 100}%)`;
      Array.from(dotbar.children).forEach((d, ii) => d.classList.toggle('active', ii === idx));
    }
    createDots();
    let slideTimer = setInterval(() => { idx = (idx + 1) % slides.length; update() }, 4500);
    slidesEl.addEventListener('mouseenter', () => clearInterval(slideTimer));
    slidesEl.addEventListener('mouseleave', () => slideTimer = setInterval(() => { idx = (idx + 1) % slides.length; update() }, 4500));

    /* ===== render rooms ===== */
    const roomList = document.getElementById('roomList');
    function renderRooms() {
      roomList.innerHTML = '';
      ROOMS.forEach(r => {
        const el = document.createElement('div'); el.className = 'room';
        el.innerHTML = `
          <div class="thumb" style="background-image:url('${r.img}')"></div>
          <div class="content">
            <h3>${r.name}</h3>
            <p>${r.desc}</p>
            <div class="meta"><div class="price">₹${r.price.toLocaleString()}</div><div><button class="btn-sm" data-id="${r.id}">Book</button></div></div>
          </div>`;
        roomList.appendChild(el);
      })
    }
    renderRooms();

    /* ===== quick book price calc ===== */
    const qRoom = document.getElementById('q-room');
    const qIn = document.getElementById('q-in');
    const qOut = document.getElementById('q-out');
    const pricePreview = document.getElementById('pricePreview');

    function nightsBetween(a, b) {
      const d1 = new Date(a); const d2 = new Date(b);
      if (isNaN(d1) || isNaN(d2)) return 0;
      const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    }

    document.getElementById('viewPrices').addEventListener('click', () => {
      const option = qRoom.options[qRoom.selectedIndex];
      const price = option ? Number(option.dataset.price || 0) : 0;
      const n = nightsBetween(qIn.value, qOut.value);
      if (!price) return pricePreview.textContent = 'Please pick a room type.';
      if (!n) return pricePreview.textContent = 'Please choose valid check-in & check-out dates.';
      pricePreview.textContent = `₹${(price * n).toLocaleString()} — ${n} night(s) at ₹${price.toLocaleString()} / night`;
    });

    /* ===== modal & booking ===== */
    const modal = document.getElementById('modal');
    const modalForm = document.getElementById('modalForm');
    const modalTitle = document.getElementById('modalTitle');
    const mTotal = document.getElementById('m-total');
    const downloadBtn = document.getElementById('downloadReceipt');

    let selectedRoom = null;

    function openModal(roomId) {
      selectedRoom = ROOMS.find(r => r.id === roomId);
      modalTitle.textContent = `Reserve — ${selectedRoom.name}`;
      document.getElementById('m-in').value = '';
      document.getElementById('m-out').value = '';
      document.getElementById('m-name').value = '';
      document.getElementById('m-email').value = '';
      mTotal.textContent = '₹0';
      document.getElementById('modalMsg').textContent = '';
      modal.classList.add('open');
    }
    function closeModal() { modal.classList.remove('open') }
    document.getElementById('closeModal').addEventListener('click', closeModal);

    roomList.addEventListener('click', (e) => {
      if (e.target.matches('button')) {
        const id = e.target.dataset.id; openModal(id);
      }
    });

    document.getElementById('openBookingBtn').addEventListener('click', () => openModal('double'));

    function calcModalTotal() {
      const inD = document.getElementById('m-in').value;
      const outD = document.getElementById('m-out').value;
      const n = nightsBetween(inD, outD);
      const total = n * (selectedRoom ? selectedRoom.price : 0);
      mTotal.textContent = `₹${total.toLocaleString()}`;
      return { n, total };
    }

    document.getElementById('m-in').addEventListener('change', calcModalTotal);
    document.getElementById('m-out').addEventListener('change', calcModalTotal);

    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('m-name').value.trim();
      const email = document.getElementById('m-email').value.trim();
      const inD = document.getElementById('m-in').value;
      const outD = document.getElementById('m-out').value;
      const { n, total } = calcModalTotal();
      if (!name || !email || !inD || !outD || n <= 0) { document.getElementById('modalMsg').textContent = 'Please fill valid details.'; return }

      const booking = { id: 'BKG' + Date.now(), room: selectedRoom.id, roomName: selectedRoom.name, name, email, checkin: inD, checkout: outD, nights: n, total: total, created: new Date().toISOString() };
      saveBooking(booking);
      document.getElementById('modalMsg').textContent = 'Booking confirmed — check My Bookings to view or download receipt.';
      closeModal();
      showBookingsModal();
    });

    downloadBtn.addEventListener('click', () => {
      const name = document.getElementById('m-name').value.trim();
      const email = document.getElementById('m-email').value.trim();
      const inD = document.getElementById('m-in').value;
      const outD = document.getElementById('m-out').value;
      const { n, total } = calcModalTotal();
      if (!name || !email || !inD || !outD || n <= 0) { document.getElementById('modalMsg').textContent = 'Please fill valid details before download.'; return }
      const booking = { id: 'BKG' + Date.now(), room: selectedRoom.id, roomName: selectedRoom.name, name, email, checkin: inD, checkout: outD, nights: n, total: total, created: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(booking, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `${booking.id}.json`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    });

    /* quick book submit */
    document.getElementById('quickBook').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = qRoom.value; if (!v) return alert('Select a room type');
      const room = ROOMS.find(r => r.id === v);
      const name = document.getElementById('q-name').value.trim();
      const inD = qIn.value; const outD = qOut.value; const n = nightsBetween(inD, outD);
      if (!name || !inD || !outD || n <= 0) return alert('Please provide valid name and dates');
      const booking = { id: 'BKG' + Date.now(), room: room.id, roomName: room.name, name, checkin: inD, checkout: outD, nights: n, total: room.price * n, created: new Date().toISOString() };
      saveBooking(booking);
      alert(`Thanks ${name}! Booking confirmed for ${n} night(s).`);
      document.getElementById('quickBook').reset();
    });

    /* bookings storage */
    function saveBooking(b) {
      const all = JSON.parse(localStorage.getItem('ph_bookings') || '[]');
      all.unshift(b); localStorage.setItem('ph_bookings', JSON.stringify(all));
    }

    /* bookings modal */
    const bookingsModal = document.getElementById('bookingsModal');
    document.getElementById('viewBookingsBtn').addEventListener('click', showBookingsModal);
    document.getElementById('closeBookings').addEventListener('click', () => bookingsModal.classList.remove('open'));

    function showBookingsModal() {
      const list = JSON.parse(localStorage.getItem('ph_bookings') || '[]');
      const out = document.getElementById('bookingsList');
      if (!list.length) { out.innerHTML = '<div class="muted">No bookings yet.</div>' }
      else {
        out.innerHTML = list.map(b => `
          <div style="background:var(--bg);padding:10px;border-radius:8px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:700">${b.roomName} — ${b.id}</div>
              <div class="muted">${b.name} • ${b.checkin} → ${b.checkout} • ${b.nights} night(s)</div>
            </div>
            <div style="text-align:right">
              <div style="font-weight:800">₹${b.total.toLocaleString()}</div>
              <div style="margin-top:8px"><button class="btn-sm" data-id="${b.id}">Download</button></div>
            </div>
          </div>`).join('');
      }
      bookingsModal.classList.add('open');
    }

    // download booking from list
    document.getElementById('bookingsList').addEventListener('click', (e) => {
      if (e.target.matches('button')) {
        const id = e.target.dataset.id;
        const list = JSON.parse(localStorage.getItem('ph_bookings') || '[]');
        const b = list.find(x => x.id === id);
        if (!b) return;
        const blob = new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `${b.id}.json`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      }
    });

    /* open modal when clicking room card book (handled above) */

    /* close modal when clicking overlay */
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', (ev) => { if (ev.target === m) m.classList.remove('open') }));

    /* init: hook book button on room cards created after render */
    // (already delegated above)

    /* small enhancement: open details if person clicks a room card (not only button) */
    roomList.addEventListener('click', (e) => {
      const card = e.target.closest('.room');
      if (!card) return;
      const btn = card.querySelector('button');
      if (e.target !== btn) btn.click();
    });

    /* small UX: smooth scroll for nav */
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }));

    document.getElementById("year").textContent = new Date().getFullYear();
  

