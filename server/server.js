// ==========================================================================
// ENDPOINT ADMIN / KASIR (TAHAP 5)
// ==========================================================================

// Verifikasi PIN Admin sederhana
app.post('/api/admin/login', (req, res) => {
  const { pin } = req.body;
  const validPin = process.env.ADMIN_PIN || '1234';
  if (String(pin) === String(validPin)) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false, error: 'PIN Kasir salah' });
});

// Tambah Menu Baru ke MySQL
app.post('/api/menu', async (req, res) => {
  const { id, name, category, price, rating, popular, best, image, desc } = req.body;
  if (!name || !category || !price) {
    return res.status(400).json({ error: 'Nama, kategori, dan harga wajib diisi' });
  }

  const slugId = id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  try {
    await pool.query(
      `INSERT INTO menu_items (id, name, category, price, rating, popular, best_selling, image, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slugId,
        name,
        category,
        Number(price),
        Number(rating || 4.7),
        popular ? 1 : 0,
        best ? 1 : 0,
        image || 'img/header-bg.jpg',
        desc || 'Menu spesial Kopi Kenangan.'
      ]
    );
    res.status(201).json({ id: slugId, name, category, price: Number(price) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Menu (Harga, Kategori, Popular, Best Selling)
app.put('/api/menu/:id', async (req, res) => {
  const { name, category, price, popular, best, image, desc } = req.body;
  try {
    await pool.query(
      `UPDATE menu_items
       SET name = ?, category = ?, price = ?, popular = ?, best_selling = ?, image = ?, description = ?
       WHERE id = ?`,
      [name, category, Number(price), popular ? 1 : 0, best ? 1 : 0, image, desc, req.params.id]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hapus Menu dari MySQL
app.delete('/api/menu/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM menu_items WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});