// backend/api-test.cjs  -- Member 4 API tester (run: node api-test.cjs)
const BASE = process.env.BASE || "http://localhost:3000";
const FAKE_ID = "507f1f77bcf86cd799439011"; // valid format, doesn't exist
const results = [];

async function call(method, path, body) {
    const res = await fetch(BASE + path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
    });
    let data = null;
    try { data = await res.json(); } catch {}
    return { status: res.status, data };
}

function check(name, ok, extra = "") {
    results.push(ok);
    console.log(`${ok ? "PASS" : "FAIL"}  ${name} ${ok ? "" : extra}`);
}

const goodResto = {
    name: "Test Resto", cuisine: "Burgers", description: "Temporary test restaurant",
    rating: 4.2, etaMin: 30, deliveryFee: 20, image: "/assets/images/resto_1.jpg", isOpen: true,
};

(async () => {
    console.log("== Restaurants ==");
    let r = await call("GET", "/api/restaurants");
    check("GET /api/restaurants -> 200 + array", r.status === 200 && Array.isArray(r.data), `got ${r.status}`);
    check("At least 10 restaurants seeded", Array.isArray(r.data) && r.data.length >= 10, `count=${r.data?.length}`);
    const sample = r.data?.[0];
    check("Restaurant has id (string), name, cuisine, rating, etaMin, deliveryFee, isOpen",
        sample && typeof sample.id === "string" && ["name","cuisine","rating","etaMin","deliveryFee","isOpen"].every(k => k in sample),
        JSON.stringify(sample));

    const cuisine = sample?.cuisine || "Burgers";
    r = await call("GET", "/api/restaurants?cuisine=" + encodeURIComponent(cuisine));
    check(`GET ?cuisine=${cuisine} -> 200 and all match`,
        r.status === 200 && r.data.length > 0 && r.data.every(x => x.cuisine === cuisine), `got ${r.status}`);

    r = await call("GET", "/api/restaurants?limit=3");
    check("GET ?limit=3 -> max 3 items", r.status === 200 && r.data.length <= 3);

    r = await call("POST", "/api/restaurants", { cuisine: "Burgers" });
    check("POST without name -> 400 with error message", r.status === 400 && !!r.data?.error, `got ${r.status}`);

    r = await call("POST", "/api/restaurants", goodResto);
    check("POST valid -> 201", r.status === 201 && !!r.data?.id, `got ${r.status} ${JSON.stringify(r.data)}`);
    const id = r.data?.id;

    r = await call("GET", "/api/restaurants/" + id);
    check("GET /:id -> 200", r.status === 200 && r.data.name === goodResto.name, `got ${r.status}`);
    check("GET /:id includes menu array", Array.isArray(r.data?.menu));

    r = await call("PUT", "/api/restaurants/" + id, { ...goodResto, name: "Test Resto EDITED" });
    check("PUT /:id -> 200 and updated", r.status === 200 && r.data.name === "Test Resto EDITED", `got ${r.status}`);

    console.log("\n== Error handling ==");
    for (const m of ["GET", "PUT", "DELETE"]) {
        r = await call(m, "/api/restaurants/abc", m === "PUT" ? goodResto : undefined);
        check(`${m} /api/restaurants/abc (bad id) -> 400`, r.status === 400 && !!r.data?.error, `got ${r.status}`);
    }
    for (const m of ["GET", "PUT", "DELETE"]) {
        r = await call(m, "/api/restaurants/" + FAKE_ID, m === "PUT" ? goodResto : undefined);
        check(`${m} unknown valid id -> 404`, r.status === 404 && !!r.data?.error, `got ${r.status}`);
    }

    r = await call("DELETE", "/api/restaurants/" + id);
    check("DELETE /:id -> 200", r.status === 200, `got ${r.status}`);
    r = await call("GET", "/api/restaurants/" + id);
    check("GET deleted restaurant -> 404", r.status === 404, `got ${r.status}`);

    console.log("\n== Orders ==");
    const goodOrder = {
        customerName: "Test User", phone: "01012345678", address: "123 Test Street, Alexandria",
        notes: "api test", restaurant: "Koshary El Tahrir",
        items: [{ name: "Koshary", price: 45, quantity: 2 }, { name: "Water", price: 5, quantity: 1 }],
    };
    r = await call("POST", "/api/orders", goodOrder);
    check("POST /api/orders valid -> 201", r.status === 201, `got ${r.status} ${JSON.stringify(r.data)}`);
    check("Server calculated total (expected 95 items + fee)", r.data && typeof r.data.total === "number" && r.data.total >= 95,
        `total=${r.data?.total}`);

    const noPhone = { ...goodOrder }; delete noPhone.phone;
    r = await call("POST", "/api/orders", noPhone);
    check("POST order without phone -> 400", r.status === 400 && !!r.data?.error, `got ${r.status}`);

    r = await call("POST", "/api/orders", { ...goodOrder, items: [] });
    check("POST order with empty items -> 400", r.status === 400 && !!r.data?.error, `got ${r.status}`);

    r = await call("GET", "/api/orders");
    check("GET /api/orders -> 200 + array", r.status === 200 && Array.isArray(r.data), `got ${r.status}`);
    if (r.data?.length > 1) {
        const d = r.data.map(o => new Date(o.createdAt).getTime());
        check("Orders newest first", d[0] >= d[1], "order of createdAt is wrong");
    }

    const failed = results.filter(x => !x).length;
    console.log(`\n${results.length - failed}/${results.length} passed, ${failed} failed`);
    console.log("Reminder: stop/start the server and confirm data is still there (manual check).");
    process.exit(failed ? 1 : 0);
})().catch(e => { console.error("Could not reach server. Is it running?", e.message); process.exit(1); });