        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        glovoGreen: '#00a082',
                        glovoYellow: '#ffc244',
                        glovoDark: '#1a1d23',
                        surface: '#f8fafc'
                    },
                    borderRadius: { '4xl': '2.5rem' },
                    animation: {
                        'bounce-soft': 'bounce-soft 2s infinite',
                        'fade-in': 'fadeIn 0.5s ease-out forwards'
                    },
                    keyframes: {
                        'bounce-soft': { '0%, 100%': { transform: 'translateY(-3%)' }, '50%': { transform: 'translateY(0)' } },
                        fadeIn: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
                    }
                }
            }
        }
        
        
        const db = [
            { id: 1, name: 'Salam Bro', desc: 'Бургерлер мен фри', price: 1850, cat: 'fastfood', rate: '4.8', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' },
            { id: 2, name: 'Dodo Pizza', desc: 'Ең жылдам пицца', price: 3200, cat: 'pizza', rate: '4.9', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80' },
            { id: 3, name: 'Healthy Hub', desc: 'Цезарь салаты', price: 2100, cat: 'healthy', rate: '4.5', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80' },
            { id: 4, name: 'Sweet Life', desc: 'Круассандар жиынтығы', price: 1500, cat: 'dessert', rate: '4.7', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80' },
            { id: 5, name: 'KFC', desc: 'Тауық қанаттары', price: 2400, cat: 'fastfood', rate: '4.6', img: 'https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=500&q=80' },
            { id: 6, name: 'Papa Johns', desc: 'Маргарита пиццасы', price: 3500, cat: 'pizza', rate: '4.8', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80' }
        ];

        const app = {
            cart: [], // Format: { ...product, quantity: 1 }

            init() {
                this.render(db);
                this.updateUI();
            },

            render(data) {
                const grid = document.getElementById('product-grid');
                grid.innerHTML = data.map((item, idx) => `
                    <div class="product-card bg-white rounded-4xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 group animate-fade-in" style="animation-delay: ${idx * 0.1}s">
                        <div class="relative h-72 overflow-hidden">
                            <img src="${item.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <span class="text-white font-bold">Тезірек тапсырыс бер! 🔥</span>
                            </div>
                            <div class="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl font-black shadow-sm flex items-center gap-2">
                                <span class="text-glovoYellow">★</span> ${item.rate}
                            </div>
                        </div>
                        <div class="p-8">
                            <div class="flex justify-between items-start mb-4">
                                <div>
                                    <h3 class="text-2xl font-black mb-1">${item.name}</h3>
                                    <p class="text-sm text-gray-400 font-bold">${item.desc}</p>
                                </div>
                                <div class="text-right">
                                    <span class="text-glovoGreen font-black text-xl">${item.price} ₸</span>
                                </div>
                            </div>
                            <button onclick="app.addToCart(${item.id})" class="glow-yellow w-full bg-glovoYellow text-glovoDark py-4 rounded-3xl font-black hover:bg-glovoDark hover:text-white transition-all active:scale-95 shadow-lg shadow-glovoYellow/20">
                                Себетке қосу
                            </button>
                        </div>
                    </div>
                `).join('');
            },

            addToCart(id) {
                const existing = this.cart.find(item => item.id === id);
                if (existing) {
                    existing.quantity += 1;
                } else {
                    const product = db.find(p => p.id === id);
                    this.cart.push({ ...product, quantity: 1 });
                }
                this.updateUI();
                this.showToast(`Қосылды: ${db.find(p => p.id === id).name}`);
            },

            changeQuantity(id, delta) {
                const item = this.cart.find(i => i.id === id);
                if (item) {
                    item.quantity += delta;
                    if (item.quantity <= 0) {
                        this.cart = this.cart.filter(i => i.id !== id);
                    }
                    this.updateUI();
                }
            },

            updateUI() {
                const badge = document.getElementById('cart-badge');
                const list = document.getElementById('cart-list');
                const totalText = document.getElementById('total-price');
                const subtotalText = document.getElementById('subtotal');

                // Badge logic
                const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
                badge.innerText = totalItems;
                badge.style.transform = totalItems > 0 ? 'scale(1)' : 'scale(0)';

                // Cart list logic
                if (this.cart.length === 0) {
                    list.innerHTML = `
                        <div class="flex flex-col items-center justify-center py-20 text-center opacity-20">
                            <span class="text-8xl mb-6">🛒</span>
                            <p class="text-2xl font-black">Себет бос тұр...</p>
                        </div>
                    `;
                    totalText.innerText = '0 ₸';
                    subtotalText.innerText = '0 ₸';
                    return;
                }

                let subtotal = 0;
                list.innerHTML = this.cart.map((item) => {
                    subtotal += item.price * item.quantity;
                    return `
                        <div class="cart-item-anim flex items-center gap-6 bg-gray-50 p-6 rounded-4xl border border-gray-100">
                            <img src="${item.img}" class="w-24 h-24 rounded-3xl object-cover shadow-md">
                            <div class="flex-1">
                                <h4 class="font-black text-lg mb-1">${item.name}</h4>
                                <p class="text-glovoGreen font-black mb-3">${item.price} ₸</p>
                                <div class="flex items-center gap-4 bg-white w-fit rounded-2xl p-1 shadow-sm border">
                                    <button onclick="app.changeQuantity(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center font-black hover:bg-gray-100 rounded-xl transition-colors">-</button>
                                    <span class="font-black text-sm">${item.quantity}</span>
                                    <button onclick="app.changeQuantity(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center font-black hover:bg-gray-100 rounded-xl transition-colors">+</button>
                                </div>
                            </div>
                            <div class="text-right">
                                <span class="font-black">${(item.price * item.quantity).toLocaleString()} ₸</span>
                            </div>
                        </div>
                    `;
                }).join('');

                subtotalText.innerText = `${subtotal.toLocaleString()} ₸`;
                totalText.innerText = `${subtotal.toLocaleString()} ₸`;
            },

            filter(cat) {
                const btns = document.querySelectorAll('.cat-btn');
                btns.forEach(b => b.classList.remove('active', 'bg-glovoGreen', 'text-white'));
                event.target.classList.add('active', 'bg-glovoGreen', 'text-white');

                const filtered = cat === 'all' ? db : db.filter(i => i.cat === cat);
                this.render(filtered);
            },

            search() {
                const val = document.getElementById('main-search').value.toLowerCase();
                const filtered = db.filter(i => i.name.toLowerCase().includes(val) || i.desc.toLowerCase().includes(val));
                this.render(filtered);
            },

            toggleCart() {
                document.getElementById('cart-drawer').classList.toggle('translate-x-full');
            },

            showToast(msg) {
                const t = document.getElementById('toast');
                document.getElementById('toast-msg').innerText = msg;
                t.style.opacity = '1';
                t.style.transform = 'translate(-50%, -20px)';
                setTimeout(() => {
                    t.style.opacity = '0';
                    t.style.transform = 'translate(-50%, 0)';
                }, 3000);
            },

            checkout() {
                if (this.cart.length === 0) return;
                const btn = document.getElementById('checkout-btn');
                btn.innerText = '🛵 Тапсырыс жіберілуде...';
                btn.disabled = true;
                setTimeout(() => {
                    alert('Керемет! Тапсырыс қабылданды. Курьер Данияр 25 минутта жетеді!');
                    this.cart = [];
                    this.updateUI();
                    this.toggleCart();
                    btn.innerText = 'Тапсырысты растау';
                    btn.disabled = false;
                }, 2000);
            }
        };

        app.init();