var test = require('node:test');
var assert = require('node:assert/strict');
var inventory = require('../lib/inventory');
var orders = require('../lib/orders');

test('allows a sale that consumes all sellable stock', function () {
  var products = [{ id: 6, name: 'A2 Gir Cow Ghee', stock: 4, reserved: 3 }];
  var items = [{ id: 6, qty: 1 }];

  assert.deepEqual(inventory.check(products, items), { ok: true });

  inventory.reserve(products, items);
  assert.equal(products[0].stock, 3);
  assert.equal(inventory.getSellableStock(products[0]), 0);
});

test('rejects a sale that exceeds sellable stock', function () {
  var products = [{ id: 6, name: 'A2 Gir Cow Ghee', stock: 4, reserved: 3 }];

  assert.deepEqual(inventory.check(products, [{ id: 6, qty: 2 }]), {
    ok: false,
    msg: 'A2 Gir Cow Ghee is out of stock (1 sellable available)'
  });
});

test('cancelling an order restores stock by item id exactly once', function () {
  var product = { id: 6, stock: 1, reserved: 1 };
  var db = {
    products: [product],
    orders: [{
      id: 1007,
      status: 'pending',
      paymentMode: 'cash',
      total: 900,
      items: [{ id: 6, qty: 2 }]
    }]
  };

  var cancelled = orders.cancel(db, 1007, 'test cancellation');
  assert.equal(cancelled.ok, true);
  assert.equal(product.stock, 3);
  assert.equal(product.reserved, 1);
  assert.equal(inventory.getSellableStock(product), 2);

  var repeated = orders.cancel(db, 1007, 'repeat');
  assert.equal(repeated.ok, false);
  assert.equal(product.stock, 3);
});
