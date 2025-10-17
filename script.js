// ====== KHỞI TẠO DỮ LIỆU MẪU (CHỈ TẠO 1 LẦN) ======
if (!localStorage.getItem('products')) {
  const sampleProducts = [
    {
      name: 'Laptop ASUS',
      price: 15000000,
      desc: 'Laptop mỏng nhẹ, pin khỏe',
      image: 'https://cdn.tgdd.vn/Products/Images/44/303107/asus-vivobook-s-14-s5406ma-i5-ql474w-thumb-600x600.jpg'
    },
    {
      name: 'iPhone 15',
      price: 25000000,
      desc: 'Điện thoại Apple cao cấp',
      image: 'https://cdn.tgdd.vn/Products/Images/42/303607/iphone-15-blue-thumbnew-600x600.jpg'
    },
    {
      name: 'Tai nghe Sony WH-1000XM5',
      price: 8000000,
      desc: 'Chống ồn chủ động, pin 30h',
      image: 'https://cdn.tgdd.vn/Products/Images/54/287018/sony-wh-1000xm5-black-thumb-600x600.jpg'
    },
  ];
  localStorage.setItem('products', JSON.stringify(sampleProducts));
}

if (!localStorage.getItem('users')) {
  const sampleUsers = [
    { name: 'Admin', email: 'admin@example.com', role: 'admin' },
    { name: 'Người dùng A', email: 'user@example.com', role: 'user' }
  ];
  localStorage.setItem('users', JSON.stringify(sampleUsers));
}

// ========== LOGIN ==========
if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value.trim();
    const error = document.getElementById('error');

    if (email === 'admin@example.com' && pass === '123456') {
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('loggedIn', 'true');
      location.href = 'admin.html';
    } else if (email === 'user@example.com' && pass === '123456') {
      localStorage.setItem('userRole', 'user');
      localStorage.setItem('loggedIn', 'true');
      location.href = 'home.html';
    } else {
      error.textContent = 'Sai email hoặc mật khẩu!';
    }
  });
}

// ========== LOGOUT ==========
if (document.getElementById('logoutBtn')) {
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('userRole');
    location.href = 'login.html';
  });
}

// ========== ADMIN PAGE ==========
if (location.pathname.endsWith('admin.html')) {
  const role = localStorage.getItem('userRole');
  if (role !== 'admin') location.href = 'login.html';

  // --- USER CRUD ---
  const userForm = document.getElementById('userForm');
  const userList = document.getElementById('userList');
  let users = JSON.parse(localStorage.getItem('users')) || [];
  let editUserIndex = -1;

  const renderUsers = () => {
    userList.innerHTML = users.map((u, i) =>
      `<tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>
          <button onclick="editUser(${i})">Sửa</button>
          <button onclick="deleteUser(${i})">Xóa</button>
        </td>
      </tr>`
    ).join('');
  };

  userForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('userEmail').value;
    const role = document.getElementById('role').value;

    if (editUserIndex === -1) {
      users.push({ name, email, role });
    } else {
      users[editUserIndex] = { name, email, role };
      editUserIndex = -1;
      document.getElementById('userSubmit').textContent = 'Thêm';
    }

    localStorage.setItem('users', JSON.stringify(users));
    userForm.reset();
    renderUsers();
  });

  window.editUser = i => {
    const u = users[i];
    document.getElementById('name').value = u.name;
    document.getElementById('userEmail').value = u.email;
    document.getElementById('role').value = u.role;
    document.getElementById('userSubmit').textContent = 'Cập nhật';
    editUserIndex = i;
  };

  window.deleteUser = i => {
    if (confirm('Xóa người dùng này?')) {
      users.splice(i, 1);
      localStorage.setItem('users', JSON.stringify(users));
      renderUsers();
    }
  };

  renderUsers();

  // --- PRODUCT CRUD ---
  const productForm = document.getElementById('productForm');
  const productList = document.getElementById('productList');
  let products = JSON.parse(localStorage.getItem('products')) || [];
  let editProductIndex = -1;

  const renderProducts = () => {
    productList.innerHTML = products.map((p, i) =>
      `<tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.desc}</td>
        <td><img src="${p.image}" width="50"></td>
        <td>
          <button onclick="editProduct(${i})">Sửa</button>
          <button onclick="deleteProduct(${i})">Xóa</button>
        </td>
      </tr>`
    ).join('');
  };

  productForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('productName').value;
    const price = document.getElementById('price').value;
    const desc = document.getElementById('description').value;
    const image = document.getElementById('image').value;

    if (editProductIndex === -1) {
      products.push({ name, price, desc, image });
    } else {
      products[editProductIndex] = { name, price, desc, image };
      editProductIndex = -1;
      document.getElementById('productSubmit').textContent = 'Thêm';
    }

    localStorage.setItem('products', JSON.stringify(products));
    productForm.reset();
    renderProducts();
  });

  window.editProduct = i => {
    const p = products[i];
    document.getElementById('productName').value = p.name;
    document.getElementById('price').value = p.price;
    document.getElementById('description').value = p.desc;
    document.getElementById('image').value = p.image;
    document.getElementById('productSubmit').textContent = 'Cập nhật';
    editProductIndex = i;
  };

  window.deleteProduct = i => {
    if (confirm('Xóa sản phẩm này?')) {
      products.splice(i, 1);
      localStorage.setItem('products', JSON.stringify(products));
      renderProducts();
    }
  };

  renderProducts();
}

// ========== HOME PAGE ==========
if (location.pathname.endsWith('home.html')) {
  const role = localStorage.getItem('userRole');
  if (role !== 'user') location.href = 'login.html';

  const products = JSON.parse(localStorage.getItem('products')) || [];
  const container = document.getElementById('productContainer');

  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>${p.price}₫</p>
      <p>${p.desc}</p>
    </div>
  `).join('');
}
