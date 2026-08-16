import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Mic, Search, MapPin, Star, Phone, MessageCircle, Check, X, ChevronRight,
  ChevronLeft, Clock, Users, Home, List, User, Menu, ArrowLeft, Map as MapIcon,
  Package, ShieldCheck, PhoneCall, PhoneOff, Send, Play, Pause, RotateCcw,
  LayoutGrid, Bell, Settings, Award, CheckCircle2, XCircle, Loader2
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* MOCK DATA                                                           */
/* ------------------------------------------------------------------ */

const CATS = {
  milk: { label: "Milk", emoji: "🥛", item: "Milk", verb: "Buy milk", helpers: "milk vendors",
    providers: [
      { id: "milk-1", name: "Ravi Milk Point", rating: 4.7, distance: 0.6, open: true, verified: true, price: "₹32 / litre", completed: 1240 },
      { id: "milk-2", name: "Murugan Milk Centre", rating: 4.5, distance: 1.1, open: true, verified: true, price: "₹30 / litre", completed: 860 },
      { id: "milk-3", name: "Sri Lakshmi Milk Shop", rating: 4.6, distance: 1.4, open: true, verified: true, price: "₹31 / litre", completed: 512 },
    ]},
  vegetables: { label: "Vegetables", emoji: "🥦", item: "Vegetables", verb: "Buy vegetables", helpers: "vegetable shops",
    providers: [
      { id: "veg-1", name: "Amman Fresh Veggies", rating: 4.6, distance: 0.5, open: true, verified: true, price: "₹40 / kg avg", completed: 980 },
      { id: "veg-2", name: "Kelambakkam Vegetable Mart", rating: 4.4, distance: 0.9, open: true, verified: true, price: "₹38 / kg avg", completed: 640 },
      { id: "veg-3", name: "Green Basket", rating: 4.8, distance: 1.6, open: false, verified: true, price: "₹42 / kg avg", completed: 1510 },
    ]},
  fish: { label: "Fish", emoji: "🐟", item: "Fish", verb: "Buy fish", helpers: "fish sellers",
    providers: [
      { id: "fish-1", name: "Coastal Catch Fish Stall", rating: 4.5, distance: 0.8, open: true, verified: true, price: "₹280 / kg avg", completed: 430 },
      { id: "fish-2", name: "Marina Fresh Fish", rating: 4.3, distance: 1.3, open: true, verified: true, price: "₹260 / kg avg", completed: 310 },
      { id: "fish-3", name: "Selvam Fish Centre", rating: 4.6, distance: 1.9, open: true, verified: false, price: "₹250 / kg avg", completed: 205 },
    ]},
  chicken: { label: "Chicken", emoji: "🍗", item: "Chicken", verb: "Buy chicken", helpers: "meat shops",
    providers: [
      { id: "chk-1", name: "Nandhini Chicken Stall", rating: 4.7, distance: 0.4, open: true, verified: true, price: "₹210 / kg", completed: 1120 },
      { id: "chk-2", name: "Fresh Cuts Meat Shop", rating: 4.5, distance: 1.0, open: true, verified: true, price: "₹220 / kg", completed: 690 },
      { id: "chk-3", name: "City Broiler Centre", rating: 4.2, distance: 1.7, open: true, verified: true, price: "₹205 / kg", completed: 388 },
    ]},
  food: { label: "Food", emoji: "🍱", item: "Lunch", verb: "Order lunch", helpers: "nearby kitchens",
    providers: [
      { id: "food-1", name: "Amma's Kitchen", rating: 4.8, distance: 0.5, open: true, verified: true, price: "₹120 meal", completed: 2200 },
      { id: "food-2", name: "Saravana Mess", rating: 4.6, distance: 0.9, open: true, verified: true, price: "₹110 meal", completed: 1740 },
      { id: "food-3", name: "Spice Route Tiffin", rating: 4.4, distance: 1.5, open: true, verified: true, price: "₹150 meal", completed: 640 },
    ]},
  tailor: { label: "Tailor", emoji: "🧵", item: "Alteration", verb: "Get it altered", helpers: "tailors",
    providers: [
      { id: "tal-1", name: "Perfect Fit Tailors", rating: 4.7, distance: 0.7, open: true, verified: true, price: "₹80 / item", completed: 860 },
      { id: "tal-2", name: "New Look Stitching", rating: 4.5, distance: 1.2, open: true, verified: true, price: "₹70 / item", completed: 520 },
      { id: "tal-3", name: "Selvi Boutique & Tailors", rating: 4.6, distance: 2.0, open: false, verified: true, price: "₹90 / item", completed: 940 },
    ]},
  ironing: { label: "Ironing", emoji: "👔", item: "Ironing", verb: "Get clothes ironed", helpers: "ironing workers",
    providers: [
      { id: "iron-1", name: "Suresh Ironing Service", rating: 4.6, distance: 0.3, open: true, verified: true, price: "₹6 / piece", completed: 3100 },
      { id: "iron-2", name: "QuickPress Ironing", rating: 4.4, distance: 0.8, open: true, verified: true, price: "₹5 / piece", completed: 1480 },
      { id: "iron-3", name: "Neat & Press", rating: 4.7, distance: 1.3, open: true, verified: true, price: "₹6 / piece", completed: 970 },
    ]},
  laundry: { label: "Laundry", emoji: "🧺", item: "Laundry", verb: "Get laundry done", helpers: "laundry services",
    providers: [
      { id: "lau-1", name: "CleanCycle Laundry", rating: 4.5, distance: 0.9, open: true, verified: true, price: "₹40 / kg", completed: 610 },
      { id: "lau-2", name: "WashPro Laundromat", rating: 4.3, distance: 1.4, open: true, verified: true, price: "₹35 / kg", completed: 402 },
      { id: "lau-3", name: "Sparkle Laundry Point", rating: 4.6, distance: 2.1, open: true, verified: false, price: "₹38 / kg", completed: 255 },
    ]},
  turf: { label: "Turf", emoji: "⚽", item: "Turf booking", verb: "Book a turf", helpers: "turf grounds",
    providers: [
      { id: "turf-1", name: "GreenArena Turf", rating: 4.8, distance: 1.2, open: true, verified: true, price: "₹900 / hr", completed: 410 },
      { id: "turf-2", name: "Kickstart Sports Turf", rating: 4.5, distance: 2.3, open: true, verified: true, price: "₹800 / hr", completed: 260 },
      { id: "turf-3", name: "Victory Ground", rating: 4.6, distance: 3.0, open: true, verified: true, price: "₹850 / hr", completed: 190 },
    ]},
  grocery: { label: "Grocery", emoji: "🛒", item: "Groceries", verb: "Buy groceries", helpers: "grocery stores",
    providers: [
      { id: "gro-1", name: "Sri Balaji Grocery", rating: 4.6, distance: 0.5, open: true, verified: true, price: "Varies", completed: 1890 },
      { id: "gro-2", name: "Kelambakkam Kirana Store", rating: 4.4, distance: 0.8, open: true, verified: true, price: "Varies", completed: 1120 },
      { id: "gro-3", name: "Daily Needs Supermarket", rating: 4.7, distance: 1.5, open: true, verified: true, price: "Varies", completed: 2340 },
    ]},
  bakery: { label: "Bakery", emoji: "🍞", item: "Bakery items", verb: "Order from a bakery", helpers: "bakeries",
    providers: [
      { id: "bak-1", name: "Golden Crust Bakery", rating: 4.7, distance: 0.6, open: true, verified: true, price: "From ₹40", completed: 730 },
      { id: "bak-2", name: "Sweet Treat Bakes", rating: 4.5, distance: 1.1, open: true, verified: true, price: "From ₹35", completed: 505 },
      { id: "bak-3", name: "Hot Bread Corner", rating: 4.4, distance: 1.6, open: true, verified: false, price: "From ₹30", completed: 260 },
    ]},
  plumber: { label: "Plumber", emoji: "🔧", item: "Plumbing visit", verb: "Fix a leak", helpers: "plumbers",
    providers: [
      { id: "plu-1", name: "Rajesh Plumbing Works", rating: 4.6, distance: 1.0, open: true, verified: true, price: "₹200 visit", completed: 540 },
      { id: "plu-2", name: "FixIt Plumbing Services", rating: 4.4, distance: 1.8, open: true, verified: true, price: "₹250 visit", completed: 320 },
      { id: "plu-3", name: "Anand Pipe Solutions", rating: 4.7, distance: 2.4, open: true, verified: true, price: "₹220 visit", completed: 410 },
    ]},
  electrician: { label: "Electrician", emoji: "💡", item: "Electrical visit", verb: "Fix wiring", helpers: "electricians",
    providers: [
      { id: "ele-1", name: "PowerFix Electricals", rating: 4.5, distance: 0.9, open: true, verified: true, price: "₹200 visit", completed: 480 },
      { id: "ele-2", name: "Kumar Electric Works", rating: 4.6, distance: 1.5, open: true, verified: true, price: "₹230 visit", completed: 360 },
      { id: "ele-3", name: "BrightSpark Services", rating: 4.3, distance: 2.2, open: true, verified: false, price: "₹210 visit", completed: 190 },
    ]},
  shoerepair: { label: "Shoe Repair", emoji: "👞", item: "Shoe repair", verb: "Repair footwear", helpers: "cobblers",
    providers: [
      { id: "shoe-1", name: "StepFix Cobbler", rating: 4.5, distance: 0.7, open: true, verified: true, price: "From ₹50", completed: 300 },
      { id: "shoe-2", name: "Heel & Sole Repairs", rating: 4.3, distance: 1.4, open: true, verified: true, price: "From ₹60", completed: 210 },
      { id: "shoe-3", name: "Quick Cobbler Corner", rating: 4.4, distance: 2.0, open: true, verified: false, price: "From ₹45", completed: 150 },
    ]},
  watercan: { label: "Water Can", emoji: "💧", item: "Water can", verb: "Order drinking water", helpers: "water suppliers",
    providers: [
      { id: "wat-1", name: "AquaPure Water Supply", rating: 4.6, distance: 0.5, open: true, verified: true, price: "₹40 / can", completed: 2100 },
      { id: "wat-2", name: "Clear Spring Water Co", rating: 4.4, distance: 1.0, open: true, verified: true, price: "₹35 / can", completed: 1340 },
      { id: "wat-3", name: "Fresh Drop Water Depot", rating: 4.5, distance: 1.6, open: true, verified: true, price: "₹38 / can", completed: 780 },
    ]},
  vehiclewash: { label: "Vehicle Wash", emoji: "🚗", item: "Vehicle wash", verb: "Wash the vehicle", helpers: "washing services",
    providers: [
      { id: "veh-1", name: "ShinePro Car Wash", rating: 4.6, distance: 0.8, open: true, verified: true, price: "₹150 car", completed: 640 },
      { id: "veh-2", name: "SpeedWash Bike & Car", rating: 4.4, distance: 1.3, open: true, verified: true, price: "₹60 bike", completed: 890 },
      { id: "veh-3", name: "Sparkle Vehicle Care", rating: 4.7, distance: 2.0, open: true, verified: true, price: "₹180 car", completed: 410 },
    ]},
  general: { label: "Local Helper", emoji: "🧰", item: "Help", verb: "Get local help", helpers: "local helpers",
    providers: [
      { id: "gen-1", name: "NeedNow Verified Helper — Karthik", rating: 4.6, distance: 0.9, open: true, verified: true, price: "On request", completed: 220 },
      { id: "gen-2", name: "NeedNow Verified Helper — Priya", rating: 4.5, distance: 1.4, open: true, verified: true, price: "On request", completed: 175 },
      { id: "gen-3", name: "NeedNow Verified Helper — Mohan", rating: 4.4, distance: 2.1, open: true, verified: true, price: "On request", completed: 130 },
    ]},
};

const EXAMPLES = [
  "I need 2 litres of milk now",
  "I want to iron 12 shirts",
  "I need someone to alter my black pants",
  "I need 2 kg fish",
  "I want lunch nearby",
  "Is there a turf available tonight for 10 people?",
  "I need 1 kg vegetables",
  "I need a plumber now",
];

const POPULAR = ["milk", "vegetables", "ironing", "tailor", "fish", "chicken", "food", "turf", "laundry", "grocery"];

/* ------------------------------------------------------------------ */
/* SEMANTIC PARSER (mock)                                              */
/* ------------------------------------------------------------------ */

function detectCategory(text) {
  const t = text.toLowerCase();
  const rules = [
    [/milk/, "milk"],
    [/veg(etable)?s?/, "vegetables"],
    [/\bfish\b/, "fish"],
    [/chicken|mutton|\bmeat\b/, "chicken"],
    [/lunch|dinner|breakfast|\bfood\b|\bmeal\b|tiffin/, "food"],
    [/alter|tailor|stitch/, "tailor"],
    [/\biron(ing)?\b|\bpress\b/, "ironing"],
    [/laundry|wash.*clothes/, "laundry"],
    [/\bturf\b|football|cricket ground/, "turf"],
    [/grocery|groceries|kirana/, "grocery"],
    [/bakery|\bcake\b|\bbread\b/, "bakery"],
    [/plumb|leak|\bpipe\b|\btap\b/, "plumber"],
    [/electric|wiring|fan repair|\bswitch\b/, "electrician"],
    [/\bshoe\b|chappal|footwear/, "shoerepair"],
    [/water can|drinking water/, "watercan"],
    [/car wash|bike wash|vehicle wash/, "vehiclewash"],
  ];
  for (const [re, id] of rules) if (re.test(t)) return id;
  return "general";
}

function normalizeUnit(u) {
  const x = u.toLowerCase();
  if (/^l$|litre|liter/.test(x)) return "litres";
  if (/^kg/.test(x)) return "kg";
  if (/shirt/.test(x)) return "shirts";
  if (/pant/.test(x)) return "pants";
  return x;
}

function parseNeed(rawText) {
  const text = rawText.trim();
  const categoryId = detectCategory(text);
  const meta = CATS[categoryId];

  const qtyMatch = text.match(/(\d+(\.\d+)?)\s*(litres?|liters?|\bl\b|kgs?|kg|shirts?|pants?)/i);
  const quantity = qtyMatch ? `${qtyMatch[1]} ${normalizeUnit(qtyMatch[3])}` : null;

  const peopleMatch = text.match(/for\s+(\d+)\s+people/i);
  const people = peopleMatch ? peopleMatch[1] : null;

  let time = "Flexible";
  if (/tonight/i.test(text)) time = "Tonight";
  else if (/tomorrow/i.test(text)) time = "Tomorrow";
  else if (/today/i.test(text)) time = "Today";
  else if (/now|right now|urgent/i.test(text)) time = "Now";

  return {
    categoryId,
    categoryLabel: meta.label,
    emoji: meta.emoji,
    intent: meta.verb,
    product: meta.item,
    quantity,
    people,
    time,
    location: "Nearby",
  };
}

function requestLabel(entities) {
  let s = entities.quantity ? `${entities.quantity} of ${entities.product.toLowerCase()}` : entities.product;
  if (entities.people) s += ` for ${entities.people} people`;
  return s;
}

/* ------------------------------------------------------------------ */
/* SMALL HELPERS                                                       */
/* ------------------------------------------------------------------ */

let reqCounter = 1000;
function newRequestId() { reqCounter += 1; return `req-${reqCounter}`; }

function timeAgo(ts) {
  const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return "Just now";
  const m = Math.round(s / 60);
  return `${m} min ago`;
}

/* ------------------------------------------------------------------ */
/* SHARED UI PIECES                                                    */
/* ------------------------------------------------------------------ */

function Stamp({ label, value, delay, ready }) {
  return (
    <div className={"stampRow" + (ready ? " stampRow--ready" : "")} style={{ transitionDelay: `${delay}ms` }}>
      <span className="stampRow__label">{label}</span>
      <span className="stampRow__value">{value || "—"}</span>
    </div>
  );
}

function TicketStub({ entities, stepsReady, compact }) {
  return (
    <div className={"ticket" + (compact ? " ticket--compact" : "")}>
      <div className="ticket__top">
        <span className="ticket__brand">NEEDNOW</span>
        <span className="ticket__tag">TICKET</span>
      </div>
      <div className="ticket__body">
        <Stamp label="INTENT" value={entities.intent} delay={0} ready={stepsReady >= 1} />
        <Stamp label="CATEGORY" value={entities.categoryLabel} delay={120} ready={stepsReady >= 1} />
        <Stamp label="ITEM" value={entities.product} delay={240} ready={stepsReady >= 2} />
        <Stamp label="QTY" value={entities.quantity || (entities.people ? `${entities.people} people` : "As needed")} delay={360} ready={stepsReady >= 2} />
        <Stamp label="TIME" value={entities.time} delay={480} ready={stepsReady >= 3} />
        <Stamp label="LOCATION" value={entities.location} delay={600} ready={stepsReady >= 3} />
      </div>
      <div className="ticket__perf" aria-hidden="true" />
    </div>
  );
}

function StarRating({ value }) {
  return <span className="starRow"><Star size={13} fill="currentColor" strokeWidth={0} /> {value.toFixed(1)}</span>;
}

function ProviderCard({ p, categoryEmoji, onRequest, onCall, onOpen, requestedState }) {
  return (
    <div className="pcard" onClick={() => onOpen(p)}>
      <div className="pcard__avatar">{categoryEmoji}</div>
      <div className="pcard__main">
        <div className="pcard__nameRow">
          <span className="pcard__name">{p.name}</span>
          {p.verified && <ShieldCheck size={14} className="verifiedIcon" />}
        </div>
        <div className="pcard__meta">
          <StarRating value={p.rating} />
          <span className="dot">•</span>
          <span>{p.distance} km</span>
          <span className="dot">•</span>
          <span className={p.open ? "openTag" : "closedTag"}>{p.open ? "Open now" : "Closed"}</span>
        </div>
        <div className="pcard__price">{p.price}</div>
      </div>
      <div className="pcard__actions" onClick={(e) => e.stopPropagation()}>
        {requestedState ? (
          <span className="pcard__requested"><Check size={13} /> Requested</span>
        ) : (
          <button className="btn btn--primary btn--sm" onClick={() => onRequest(p)} disabled={!p.open}>Request</button>
        )}
        <button className="btn btn--ghost btn--sm" onClick={() => onCall(p)}><Phone size={13} /> Call</button>
      </div>
    </div>
  );
}

function MapView({ providers, selectedId, onSelect }) {
  const positions = useRef(providers.map((_, i) => ({
    top: 18 + ((i * 37) % 55) + (i % 2 === 0 ? 6 : 0),
    left: 15 + ((i * 53) % 65),
  }))).current;
  return (
    <div className="mapWrap">
      <div className="mapGrid" aria-hidden="true" />
      <div className="mapUser">
        <div className="mapUser__dot" />
        <div className="mapUser__pulse" />
        <span className="mapUser__label">You</span>
      </div>
      {providers.map((p, i) => (
        <button
          key={p.id}
          className={"mapPin" + (selectedId === p.id ? " mapPin--active" : "")}
          style={{ top: `${positions[i].top}%`, left: `${positions[i].left}%` }}
          onClick={() => onSelect(p)}
          aria-label={p.name}
        >
          <MapPin size={selectedId === p.id ? 26 : 20} fill={selectedId === p.id ? "currentColor" : "none"} />
        </button>
      ))}
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    pending: { text: "Pending", cls: "pill--amber" },
    accepted: { text: "Accepted", cls: "pill--success" },
    declined: { text: "Declined", cls: "pill--danger" },
    cancelled: { text: "Cancelled", cls: "pill--muted" },
    completed: { text: "Completed", cls: "pill--success" },
  };
  const m = map[status] || map.pending;
  return <span className={"pill " + m.cls}>{m.text}</span>;
}

/* ------------------------------------------------------------------ */
/* SCREENS — USER                                                      */
/* ------------------------------------------------------------------ */

function HomeScreen({ onSubmit, needInput, setNeedInput, listening, onVoice, onQuickPick }) {
  const [exIndex, setExIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setExIndex((i) => (i + 1) % EXAMPLES.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="screen homeScreen">
      <div className="locRow">
        <MapPin size={14} />
        <span>Kelambakkam, Chennai</span>
      </div>

      <div className="hero">
        <div className="hero__logo">NeedNow</div>
        <h1 className="hero__title">What do you need right now?</h1>
        <p className="hero__sub">Don't search for a service. Just tell NeedNow what you need — in your own words.</p>

        <form
          className="needForm"
          onSubmit={(e) => { e.preventDefault(); if (needInput.trim()) onSubmit(needInput.trim()); }}
        >
          <div className="needForm__field">
            <input
              className="needForm__input"
              placeholder="What do you need right now?"
              value={needInput}
              onChange={(e) => setNeedInput(e.target.value)}
              aria-label="Describe what you need"
            />
            <button type="button" className={"micBtn" + (listening ? " micBtn--live" : "")} onClick={onVoice} aria-label="Speak your need">
              <Mic size={18} />
            </button>
          </div>
          {listening && <div className="listeningRow"><span className="listeningDot" /> Listening…</div>}
          <button type="submit" className="btn btn--primary btn--block" disabled={!needInput.trim()}>
            Find it Now
          </button>
        </form>

        <div className="rotator" aria-live="polite">
          <span className="rotator__prefix">Try:</span>
          <span key={exIndex} className="rotator__text">“{EXAMPLES[exIndex]}”</span>
        </div>
      </div>

      <div className="popularSection">
        <div className="popularSection__head">Popular nearby needs</div>
        <div className="popularGrid">
          {POPULAR.map((id) => (
            <button key={id} className="popularChip" onClick={() => onQuickPick(id)}>
              <span className="popularChip__emoji">{CATS[id].emoji}</span>
              <span>{CATS[id].label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ParsingScreen({ text, entities, step }) {
  const lines = [
    "Understanding your request…",
    "Extracting what you need…",
    `Finding nearby ${entities.helpersLabel}…`,
  ];
  return (
    <div className="screen parsingScreen">
      <div className="parsingScreen__quote">“{text}”</div>
      <TicketStub entities={entities} stepsReady={step} />
      <div className="parsingScreen__status">
        {step < 3 ? (
          <><Loader2 className="spin" size={16} /> {lines[Math.min(step, 2)]}</>
        ) : (
          <><Check size={16} /> Done</>
        )}
      </div>
    </div>
  );
}

function ResultsScreen({ entities, providers, onBack, onOpenProvider, onRequest, onCall, requestedIds, view, setView }) {
  const meta = CATS[entities.categoryId];
  const [selectedId, setSelectedId] = useState(providers[0] ? providers[0].id : null);
  const selected = providers.find((p) => p.id === selectedId) || null;

  return (
    <div className="screen resultsScreen">
      <div className="topRow">
        <button className="iconBtn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="topRow__title">
          <div className="topRow__eyebrow">{requestLabel(entities)}</div>
          <div className="topRow__heading">Nearby {meta.helpers}</div>
        </div>
      </div>

      <div className="viewToggle">
        <button className={view === "list" ? "viewToggle__btn viewToggle__btn--on" : "viewToggle__btn"} onClick={() => setView("list")}>
          <List size={14} /> List
        </button>
        <button className={view === "map" ? "viewToggle__btn viewToggle__btn--on" : "viewToggle__btn"} onClick={() => setView("map")}>
          <MapIcon size={14} /> Map
        </button>
      </div>

      {providers.length === 0 ? (
        <div className="emptyState">
          <div className="emptyState__emoji">🔍</div>
          <div className="emptyState__title">No nearby providers are available right now.</div>
          <div className="emptyState__sub">Try expanding your search area, or check back shortly.</div>
        </div>
      ) : (
        <div className="resultsSplit">
          <div className={"resultsSplit__list " + (view === "list" ? "isOn" : "isOffMobile")}>
            {providers.map((p) => (
              <ProviderCard
                key={p.id}
                p={p}
                categoryEmoji={meta.emoji}
                onOpen={onOpenProvider}
                onRequest={onRequest}
                onCall={onCall}
                requestedState={requestedIds.has(p.id)}
              />
            ))}
          </div>
          <div className={"resultsSplit__map " + (view === "map" ? "isOn" : "isOffMobile")}>
            <MapView providers={providers} selectedId={selectedId} onSelect={(p) => setSelectedId(p.id)} />
            {selected && (
              <div className="mapCard">
                <div className="mapCard__row">
                  <div className="mapCard__name">{selected.name}</div>
                  {selected.verified && <ShieldCheck size={14} className="verifiedIcon" />}
                </div>
                <div className="pcard__meta">
                  <StarRating value={selected.rating} />
                  <span className="dot">•</span>
                  <span>{selected.distance} km</span>
                  <span className="dot">•</span>
                  <span className={selected.open ? "openTag" : "closedTag"}>{selected.open ? "Open now" : "Closed"}</span>
                </div>
                <div className="mapCard__actions">
                  {requestedIds.has(selected.id) ? (
                    <span className="pcard__requested"><Check size={13} /> Requested</span>
                  ) : (
                    <button className="btn btn--primary btn--sm" onClick={() => onRequest(selected)} disabled={!selected.open}>Request</button>
                  )}
                  <button className="btn btn--ghost btn--sm" onClick={() => onCall(selected)}><Phone size={13} /> Call</button>
                  <button className="btn btn--ghost btn--sm" onClick={() => onOpenProvider(selected)}>Profile</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProviderDetailScreen({ provider, categoryEmoji, onBack, onRequest, onCall, requested }) {
  return (
    <div className="screen providerDetailScreen">
      <div className="topRow">
        <button className="iconBtn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="topRow__title"><div className="topRow__heading">Provider profile</div></div>
      </div>

      <div className="detailHero">
        <div className="detailHero__avatar">{categoryEmoji}</div>
        <div className="detailHero__name">{provider.name}</div>
        <div className="pcard__meta detailHero__meta">
          <StarRating value={provider.rating} />
          <span className="dot">•</span>
          <span>{provider.distance} km away</span>
          <span className="dot">•</span>
          <span className={provider.open ? "openTag" : "closedTag"}>{provider.open ? "Open now" : "Closed"}</span>
        </div>
        {provider.verified && <div className="verifiedBadge"><ShieldCheck size={14} /> Verified provider</div>}
      </div>

      <div className="statGrid">
        <div className="statGrid__cell">
          <div className="statGrid__value">{provider.completed.toLocaleString()}</div>
          <div className="statGrid__label">Completed requests</div>
        </div>
        <div className="statGrid__cell">
          <div className="statGrid__value">{provider.price}</div>
          <div className="statGrid__label">Approx. pricing</div>
        </div>
        <div className="statGrid__cell">
          <div className="statGrid__value">{provider.open ? "Available" : "Unavailable"}</div>
          <div className="statGrid__label">Current status</div>
        </div>
      </div>

      <div className="detailActions">
        {requested ? (
          <div className="pcard__requested pcard__requested--lg"><Check size={16} /> Request already sent</div>
        ) : (
          <button className="btn btn--primary btn--block" onClick={() => onRequest(provider)} disabled={!provider.open}>Send request</button>
        )}
        <button className="btn btn--ghost btn--block" onClick={() => onCall(provider)}><Phone size={15} /> Call</button>
      </div>
    </div>
  );
}

function RequestScreen({ request, onBack, onCancel, onConnect, onCall }) {
  const steps = ["Request sent", "Provider notified", request.status === "accepted" ? "Provider accepted" : "Waiting for response"];
  const activeIndex = request.status === "accepted" || request.status === "completed" ? 3 : request.status === "declined" ? 1 : request.status === "cancelled" ? 1 : 2;

  return (
    <div className="screen requestScreen">
      <div className="topRow">
        <button className="iconBtn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="topRow__title"><div className="topRow__heading">Your request</div></div>
      </div>

      <div className="reqCard">
        {request.status === "accepted" ? (
          <div className="reqCard__badge reqCard__badge--success"><CheckCircle2 size={16} /> Request accepted</div>
        ) : request.status === "declined" ? (
          <div className="reqCard__badge reqCard__badge--danger"><XCircle size={16} /> Request declined</div>
        ) : request.status === "cancelled" ? (
          <div className="reqCard__badge reqCard__badge--muted"><X size={16} /> Request cancelled</div>
        ) : (
          <div className="reqCard__badge reqCard__badge--amber"><Loader2 className="spin" size={16} /> Request sent</div>
        )}

        <div className="reqCard__provider">{request.providerName}</div>
        <div className="reqCard__item">{request.itemText}</div>
        {request.status === "accepted" && <div className="reqCard__note">{request.providerName} has been notified and accepted your request.</div>}
        {request.status === "pending" && <div className="reqCard__note">{request.providerName} has been notified.</div>}
        {request.status === "declined" && <div className="reqCard__note">{request.providerName} couldn't take this request. Try another provider nearby.</div>}

        <div className="timeline">
          {["Request sent", "Provider notified", request.status === "declined" ? "Declined" : "Provider accepted"].map((label, i) => (
            <div key={label} className={"timeline__step" + (i < activeIndex ? " timeline__step--done" : i === activeIndex ? " timeline__step--current" : "")}>
              <span className="timeline__dot" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="detailActions">
        {request.status === "accepted" ? (
          <button className="btn btn--primary btn--block" onClick={() => onConnect(request)}>You're connected — open chat</button>
        ) : request.status === "pending" ? (
          <>
            <button className="btn btn--ghost btn--block" onClick={() => onCall(request)}><Phone size={15} /> Call</button>
            <button className="btn btn--danger btn--block" onClick={() => onCancel(request)}>Cancel request</button>
          </>
        ) : (
          <button className="btn btn--secondary btn--block" onClick={onBack}>Find another provider</button>
        )}
      </div>
    </div>
  );
}

function ConnectedScreen({ request, onBack, callState, onStartCall, onEndCall, messages, onSendMessage }) {
  const [draft, setDraft] = useState("");
  return (
    <div className="screen connectedScreen">
      <div className="topRow">
        <button className="iconBtn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="topRow__title"><div className="topRow__heading">{request.providerName}</div><div className="topRow__eyebrow">{request.itemText}</div></div>
      </div>

      <div className="connectedBanner"><Check size={14} /> You're connected</div>

      {callState !== "idle" && (
        <div className="callPanel">
          {callState === "connecting" && <><Loader2 className="spin" size={20} /><div>Connecting…</div></>}
          {callState === "connected" && <><PhoneCall size={20} /><div>Call connected</div><button className="btn btn--danger btn--sm" onClick={onEndCall}><PhoneOff size={13} /> End call</button></>}
        </div>
      )}

      <div className="chatWrap">
        <div className="chatMessages">
          {messages.map((m, i) => (
            <div key={i} className={"chatBubble " + (m.from === "user" ? "chatBubble--user" : "chatBubble--them")}>{m.text}</div>
          ))}
        </div>
        <form className="chatForm" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { onSendMessage(draft.trim()); setDraft(""); } }}>
          <input className="chatForm__input" placeholder="Message the provider" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="iconBtn iconBtn--accent" aria-label="Send"><Send size={16} /></button>
        </form>
      </div>

      <div className="detailActions">
        <button className="btn btn--primary btn--block" onClick={onStartCall} disabled={callState !== "idle"}><Phone size={15} /> Call {request.providerName.split(" ")[0]}</button>
      </div>
    </div>
  );
}

function HistoryScreen({ requests }) {
  return (
    <div className="screen historyScreen">
      <div className="topRow"><div className="topRow__title"><div className="topRow__heading">My requests</div></div></div>
      {requests.length === 0 ? (
        <div className="emptyState">
          <div className="emptyState__emoji">🗒️</div>
          <div className="emptyState__title">No requests yet.</div>
          <div className="emptyState__sub">Tell NeedNow what you need and it'll show up here.</div>
        </div>
      ) : (
        <div className="historyList">
          {requests.slice().reverse().map((r) => (
            <div key={r.id} className="historyRow">
              <div className="historyRow__emoji">{CATS[r.categoryId].emoji}</div>
              <div className="historyRow__main">
                <div className="historyRow__title">{r.itemText}</div>
                <div className="historyRow__sub">{r.providerName} • {timeAgo(r.createdAt)}</div>
              </div>
              <StatusPill status={r.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ requests, persona, onSwitchPersona }) {
  const completed = requests.filter((r) => r.status === "accepted" || r.status === "completed").length;
  return (
    <div className="screen profileScreen">
      <div className="topRow"><div className="topRow__title"><div className="topRow__heading">Profile</div></div></div>
      <div className="profileCard">
        <div className="profileCard__avatar">A</div>
        <div>
          <div className="profileCard__name">Arjun Kumar</div>
          <div className="profileCard__sub">Kelambakkam, Chennai</div>
        </div>
      </div>
      <div className="statGrid">
        <div className="statGrid__cell"><div className="statGrid__value">{requests.length}</div><div className="statGrid__label">Total requests</div></div>
        <div className="statGrid__cell"><div className="statGrid__value">{completed}</div><div className="statGrid__label">Fulfilled</div></div>
        <div className="statGrid__cell"><div className="statGrid__value">3</div><div className="statGrid__label">Saved places</div></div>
      </div>
      <div className="settingsList">
        <div className="settingsList__row"><MapPin size={16} /> Saved places</div>
        <div className="settingsList__row"><Award size={16} /> Favourite providers</div>
        <div className="settingsList__row"><Settings size={16} /> Settings</div>
      </div>
      <button className="btn btn--secondary btn--block personaSwitch" onClick={onSwitchPersona}>
        Switch to provider view
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SCREENS — PROVIDER                                                  */
/* ------------------------------------------------------------------ */

function ProviderDashboard({ available, setAvailable, incoming, onAccept, onDecline, onCall, onSwitchPersona }) {
  return (
    <div className="screen providerScreen">
      <div className="providerGreeting">
        <div>
          <div className="providerGreeting__hi">Good morning, Ravi 👋</div>
          <div className="providerGreeting__biz">Ravi Milk Point</div>
        </div>
        <button className={"availToggle" + (available ? " availToggle--on" : "")} onClick={() => setAvailable((a) => !a)}>
          <span className="availToggle__dot" /> {available ? "Available" : "Busy"}
        </button>
      </div>

      <div className="sectionLabel">New requests</div>
      {incoming.length === 0 ? (
        <div className="emptyState emptyState--sm">
          <div className="emptyState__title">No new requests right now.</div>
          <div className="emptyState__sub">You'll see them here the moment someone nearby needs you.</div>
        </div>
      ) : (
        incoming.map((r) => (
          <div key={r.id} className="notifyCard">
            <div className="notifyCard__head"><Bell size={14} /> New request</div>
            <div className="notifyCard__item">{CATS[r.categoryId].emoji} {r.itemText}</div>
            <div className="notifyCard__meta">Customer: {r.customerDistance} km away • {timeAgo(r.createdAt)}</div>
            <div className="notifyCard__actions">
              <button className="btn btn--primary btn--sm" onClick={() => onAccept(r)}>Accept</button>
              <button className="btn btn--danger btn--sm" onClick={() => onDecline(r)}>Decline</button>
              <button className="btn btn--ghost btn--sm" onClick={() => onCall(r)}><Phone size={13} /> Call customer</button>
            </div>
          </div>
        ))
      )}

      <button className="btn btn--secondary btn--block personaSwitch" onClick={onSwitchPersona}>Switch to user view</button>
    </div>
  );
}

function ProviderAcceptedScreen({ accepted, onOpenConnection }) {
  return (
    <div className="screen providerScreen">
      <div className="sectionLabel">Accepted — in progress</div>
      {accepted.length === 0 ? (
        <div className="emptyState emptyState--sm">
          <div className="emptyState__title">Nothing in progress.</div>
        </div>
      ) : (
        accepted.map((r) => (
          <div key={r.id} className="notifyCard notifyCard--accepted">
            <div className="notifyCard__head notifyCard__head--success"><CheckCircle2 size={14} /> Accepted</div>
            <div className="notifyCard__item">{CATS[r.categoryId].emoji} {r.itemText}</div>
            <div className="notifyCard__meta">Customer: {r.customerDistance} km away</div>
            <div className="notifyCard__actions">
              <button className="btn btn--primary btn--sm" onClick={() => onOpenConnection(r)}>Open connection</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function ProviderHistoryScreen({ requests }) {
  return (
    <div className="screen historyScreen">
      <div className="sectionLabel">Request history</div>
      <div className="historyList">
        {requests.slice().reverse().map((r) => (
          <div key={r.id} className="historyRow">
            <div className="historyRow__emoji">{CATS[r.categoryId].emoji}</div>
            <div className="historyRow__main">
              <div className="historyRow__title">{r.itemText}</div>
              <div className="historyRow__sub">{r.customerDistance} km away • {timeAgo(r.createdAt)}</div>
            </div>
            <StatusPill status={r.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProviderProfileScreen({ onSwitchPersona }) {
  return (
    <div className="screen profileScreen">
      <div className="detailHero">
        <div className="detailHero__avatar">🥛</div>
        <div className="detailHero__name">Ravi Milk Point</div>
        <div className="pcard__meta detailHero__meta">
          <StarRating value={4.7} /><span className="dot">•</span><span>1,240 completed requests</span>
        </div>
        <div className="verifiedBadge"><ShieldCheck size={14} /> Verified provider</div>
      </div>
      <div className="statGrid">
        <div className="statGrid__cell"><div className="statGrid__value">4.7</div><div className="statGrid__label">Rating</div></div>
        <div className="statGrid__cell"><div className="statGrid__value">1,240</div><div className="statGrid__label">Completed</div></div>
        <div className="statGrid__cell"><div className="statGrid__value">₹32/L</div><div className="statGrid__label">Milk price</div></div>
      </div>
      <button className="btn btn--secondary btn--block personaSwitch" onClick={onSwitchPersona}>Switch to user view</button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DEMO MODE                                                           */
/* ------------------------------------------------------------------ */

const DEMO_SCENES = [
  { title: "Need something right now?", sub: "NeedNow connects you directly with nearby help.", visual: "logo" },
  { title: "What do you need right now?", sub: "Say it in your own words — no categories to browse.", visual: "home" },
  { title: "“I need 2 litres of milk now”", sub: "Typed straight into the box.", visual: "typing" },
  { title: "Understood.", sub: "Milk ✓  2 litres ✓  Now ✓  Nearby ✓", visual: "ticket" },
  { title: "Finding nearby providers…", sub: "Three milk vendors found close by.", visual: "map" },
  { title: "Ravi Milk Point — 0.6 km", sub: "Request sent with one tap.", visual: "request" },
  { title: "New NeedNow request", sub: "Ravi's phone lights up instantly.", visual: "notify" },
  { title: "Ravi accepted your request.", sub: "You're notified the moment he responds.", visual: "accepted" },
  { title: "You're connected", sub: "Call or message Ravi directly.", visual: "connected" },
  { title: "It works for anything nearby", sub: "Ironing, fish, a turf, a tailor — just ask.", visual: "montage" },
  { title: "Say what you need.", sub: "Get it nearby.", visual: "logo" },
];

function DemoMode({ onClose }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1 >= DEMO_SCENES.length ? i : i + 1));
      if (index + 1 >= DEMO_SCENES.length - 1) setPlaying(false);
    }, 3200);
    return () => clearTimeout(timerRef.current);
  }, [index, playing]);

  const scene = DEMO_SCENES[index];

  return (
    <div className="demoOverlay">
      <div className="demoFrame">
        <button className="iconBtn demoFrame__close" onClick={onClose} aria-label="Close demo"><X size={18} /></button>
        <div className="demoFrame__visual">
          {scene.visual === "logo" && <div className="demoLogo">NeedNow</div>}
          {scene.visual === "home" && (
            <div className="demoMock">
              <div className="demoMock__bar">📍 Kelambakkam</div>
              <div className="demoMock__box">What do you need right now?</div>
            </div>
          )}
          {scene.visual === "typing" && (
            <div className="demoMock">
              <div className="demoMock__box demoMock__box--filled">I need 2 litres of milk now</div>
            </div>
          )}
          {scene.visual === "ticket" && (
            <TicketStub entities={{ intent: "Buy milk", categoryLabel: "Milk", product: "Milk", quantity: "2 litres", time: "Now", location: "Nearby" }} stepsReady={3} compact />
          )}
          {scene.visual === "map" && (
            <div className="demoMock demoMock--map">
              <MapPin size={18} /><MapPin size={18} /><MapPin size={18} />
            </div>
          )}
          {scene.visual === "request" && (
            <div className="demoMock">
              <div className="demoMock__row"><span>🥛 Ravi Milk Point</span><span className="pill pill--amber">Sent</span></div>
            </div>
          )}
          {scene.visual === "notify" && (
            <div className="notifyCard demoNotify">
              <div className="notifyCard__head"><Bell size={14} /> New request</div>
              <div className="notifyCard__item">🥛 2 litres of milk</div>
              <div className="notifyCard__meta">Customer: 0.8 km away</div>
            </div>
          )}
          {scene.visual === "accepted" && (
            <div className="reqCard__badge reqCard__badge--success" style={{ margin: "0 auto" }}><CheckCircle2 size={16} /> Request accepted</div>
          )}
          {scene.visual === "connected" && (
            <div className="demoMock">
              <div className="connectedBanner" style={{ margin: "0 auto" }}><Check size={14} /> You're connected</div>
              <div className="demoMock__row" style={{ marginTop: 10 }}><Phone size={14} /> Call Ravi &nbsp; <MessageCircle size={14} /> Message</div>
            </div>
          )}
          {scene.visual === "montage" && (
            <div className="demoMontage">
              <span>👔 Ironing</span><span>🐟 Fish</span><span>⚽ Turf</span><span>🧵 Tailor</span>
            </div>
          )}
        </div>
        <div className="demoFrame__caption">
          <div className="demoFrame__title">{scene.title}</div>
          <div className="demoFrame__sub">{scene.sub}</div>
        </div>
        <div className="demoFrame__dots">
          {DEMO_SCENES.map((_, i) => (
            <button key={i} className={"demoDot" + (i === index ? " demoDot--on" : "")} onClick={() => setIndex(i)} aria-label={`Scene ${i + 1}`} />
          ))}
        </div>
        <div className="demoFrame__controls">
          <button className="iconBtn" onClick={() => { setIndex(0); setPlaying(true); }} aria-label="Restart"><RotateCcw size={16} /></button>
          <button className="iconBtn iconBtn--accent" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button className="iconBtn" onClick={() => setIndex((i) => Math.min(DEMO_SCENES.length - 1, i + 1))} aria-label="Next"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* APP                                                                  */
/* ------------------------------------------------------------------ */

export default function App() {
  const [persona, setPersona] = useState("user");
  const [screen, setScreen] = useState("home");
  const [providerScreen, setProviderScreen] = useState("dashboard");

  const [needInput, setNeedInput] = useState("");
  const [listening, setListening] = useState(false);
  const [parseStep, setParseStep] = useState(0);
  const [activeEntities, setActiveEntities] = useState(null);
  const [activeProviders, setActiveProviders] = useState([]);
  const [resultsView, setResultsView] = useState("list");

  const [selectedProvider, setSelectedProvider] = useState(null);
  const [requests, setRequests] = useState([]);
  const [activeRequestId, setActiveRequestId] = useState(null);

  const [callState, setCallState] = useState("idle");
  const [chats, setChats] = useState({});

  const [providerAvailable, setProviderAvailable] = useState(true);
  const [demoOpen, setDemoOpen] = useState(false);

  const timers = useRef({});

  useEffect(() => () => { Object.values(timers.current).forEach(clearTimeout); }, []);

  const activeRequest = requests.find((r) => r.id === activeRequestId) || null;

  const runParsing = useCallback((text) => {
    const entities = parseNeed(text);
    entities.helpersLabel = CATS[entities.categoryId].helpers;
    setActiveEntities(entities);
    setParseStep(0);
    setScreen("parsing");
    setTimeout(() => setParseStep(1), 550);
    setTimeout(() => setParseStep(2), 1150);
    setTimeout(() => setParseStep(3), 1750);
    setTimeout(() => {
      setActiveProviders(CATS[entities.categoryId].providers);
      setResultsView("list");
      setScreen("results");
    }, 2300);
  }, []);

  const handleSubmitNeed = (text) => {
    setNeedInput(text);
    runParsing(text);
  };

  const handleVoice = () => {
    if (listening) return;
    setListening(true);
    const phrase = "I need 2 litres of milk now";
    setTimeout(() => {
      setListening(false);
      setNeedInput(phrase);
      runParsing(phrase);
    }, 1700);
  };

  const handleQuickPick = (categoryId) => {
    const meta = CATS[categoryId];
    const text = `I need ${meta.item.toLowerCase()}`;
    setNeedInput(text);
    runParsing(text);
  };

  const goHome = () => {
    setScreen("home");
    setNeedInput("");
    setActiveEntities(null);
    setActiveProviders([]);
    setSelectedProvider(null);
  };

  const openProviderDetail = (p) => { setSelectedProvider(p); setScreen("provider"); };

  const sendRequest = (p) => {
    const id = newRequestId();
    const itemText = requestLabel(activeEntities);
    const req = {
      id,
      categoryId: activeEntities.categoryId,
      providerId: p.id,
      providerName: p.name,
      itemText,
      customerDistance: p.distance,
      status: "pending",
      createdAt: Date.now(),
    };
    setRequests((rs) => [...rs, req]);
    setActiveRequestId(id);
    setScreen("request");

    timers.current[id] = setTimeout(() => {
      setRequests((rs) => rs.map((r) => (r.id === id && r.status === "pending" ? { ...r, status: "accepted" } : r)));
    }, 6000);
  };

  const cancelRequest = (r) => {
    clearTimeout(timers.current[r.id]);
    setRequests((rs) => rs.map((x) => (x.id === r.id ? { ...x, status: "cancelled" } : x)));
  };

  const providerAccept = (r) => {
    clearTimeout(timers.current[r.id]);
    setRequests((rs) => rs.map((x) => (x.id === r.id ? { ...x, status: "accepted" } : x)));
  };

  const providerDecline = (r) => {
    clearTimeout(timers.current[r.id]);
    setRequests((rs) => rs.map((x) => (x.id === r.id ? { ...x, status: "declined" } : x)));
  };

  const openConnection = (r) => {
    setActiveRequestId(r.id);
    setCallState("idle");
    if (!chats[r.id]) {
      setChats((c) => ({ ...c, [r.id]: [{ from: "them", text: `Hi, this is ${r.providerName.split(" ")[0]}. On the way with your ${r.itemText}.` }] }));
    }
    setScreen("connected");
  };

  const startCall = () => {
    setCallState("connecting");
    setTimeout(() => setCallState("connected"), 1400);
  };
  const endCall = () => setCallState("idle");

  const sendMessage = (text) => {
    const rid = activeRequestId;
    setChats((c) => ({ ...c, [rid]: [...(c[rid] || []), { from: "user", text }] }));
    setTimeout(() => {
      setChats((c) => ({ ...c, [rid]: [...(c[rid] || []), { from: "them", text: "Got it, on my way!" }] }));
    }, 1200);
  };

  const switchPersona = () => {
    setPersona((p) => (p === "user" ? "provider" : "user"));
    setProviderScreen("dashboard");
    setScreen("home");
  };

  const requestedIds = new Set(requests.filter((r) => r.status !== "declined" && r.status !== "cancelled").map((r) => r.providerId));

  const incomingForProvider = requests.filter((r) => r.categoryId === "milk" && r.status === "pending");
  const acceptedForProvider = requests.filter((r) => r.categoryId === "milk" && r.status === "accepted");
  const providerHistory = requests.filter((r) => r.categoryId === "milk" && (r.status === "declined" || r.status === "completed"));

  const callSim = (target) => {
    setCallState("connecting");
    setTimeout(() => setCallState("connected"), 1200);
    setTimeout(() => setCallState("idle"), 4000);
  };

  /* ---------------- render ---------------- */

  let userBody = null;
  if (screen === "home") userBody = <HomeScreen onSubmit={handleSubmitNeed} needInput={needInput} setNeedInput={setNeedInput} listening={listening} onVoice={handleVoice} onQuickPick={handleQuickPick} />;
  else if (screen === "parsing") userBody = <ParsingScreen text={needInput} entities={activeEntities} step={parseStep} />;
  else if (screen === "results") userBody = (
    <ResultsScreen
      entities={activeEntities}
      providers={activeProviders}
      onBack={goHome}
      onOpenProvider={openProviderDetail}
      onRequest={sendRequest}
      onCall={callSim}
      requestedIds={requestedIds}
      view={resultsView}
      setView={setResultsView}
    />
  );
  else if (screen === "provider") userBody = (
    <ProviderDetailScreen
      provider={selectedProvider}
      categoryEmoji={activeEntities ? activeEntities.emoji : "🧰"}
      onBack={() => setScreen("results")}
      onRequest={sendRequest}
      onCall={callSim}
      requested={requestedIds.has(selectedProvider ? selectedProvider.id : "")}
    />
  );
  else if (screen === "request" && activeRequest) userBody = (
    <RequestScreen
      request={activeRequest}
      onBack={() => setScreen("results")}
      onCancel={cancelRequest}
      onConnect={openConnection}
      onCall={callSim}
    />
  );
  else if (screen === "connected" && activeRequest) userBody = (
    <ConnectedScreen
      request={activeRequest}
      onBack={() => setScreen("request")}
      callState={callState}
      onStartCall={startCall}
      onEndCall={endCall}
      messages={chats[activeRequest.id] || []}
      onSendMessage={sendMessage}
    />
  );
  else if (screen === "history") userBody = <HistoryScreen requests={requests} />;
  else if (screen === "profile") userBody = <ProfileScreen requests={requests} persona={persona} onSwitchPersona={switchPersona} />;
  else userBody = <HomeScreen onSubmit={handleSubmitNeed} needInput={needInput} setNeedInput={setNeedInput} listening={listening} onVoice={handleVoice} onQuickPick={handleQuickPick} />;

  let providerBody = null;
  if (providerScreen === "dashboard") providerBody = (
    <ProviderDashboard
      available={providerAvailable}
      setAvailable={setProviderAvailable}
      incoming={incomingForProvider}
      onAccept={providerAccept}
      onDecline={providerDecline}
      onCall={callSim}
      onSwitchPersona={switchPersona}
    />
  );
  else if (providerScreen === "requests") providerBody = <ProviderAcceptedScreen accepted={acceptedForProvider} onOpenConnection={openConnection} />;
  else if (providerScreen === "history") providerBody = <ProviderHistoryScreen requests={providerHistory} />;
  else if (providerScreen === "profile") providerBody = <ProviderProfileScreen onSwitchPersona={switchPersona} />;

  const showBottomNavUser = persona === "user" && ["home", "results", "history", "profile"].includes(screen);
  const showBottomNavProvider = persona === "provider" && ["dashboard", "requests", "history", "profile"].includes(providerScreen);

  return (
    <div className="nnRoot">
      <style>{CSS}</style>

      <div className="appShell">
        <div className="appTopbar">
          <div className="appTopbar__brand">NeedNow</div>
          <div className="appTopbar__right">
            <button className="demoBtn" onClick={() => setDemoOpen(true)}><Play size={12} /> Watch demo</button>
            <span className={"personaTag" + (persona === "provider" ? " personaTag--provider" : "")}>{persona === "user" ? "User app" : "Provider app"}</span>
          </div>
        </div>

        <div className="appBody">
          {persona === "user" ? userBody : (
            <>
              {screen === "request" && activeRequest && persona === "user" ? null : null}
              {providerBody}
            </>
          )}
        </div>

        {persona === "user" && screen === "connected" && null}

        {persona === "user" && showBottomNavUser && (
          <nav className="bottomNav">
            <button className={"bottomNav__btn" + (screen === "home" ? " isOn" : "")} onClick={goHome}><Home size={19} /><span>Home</span></button>
            <button className={"bottomNav__btn" + (screen === "results" ? " isOn" : "")} onClick={() => activeEntities && setScreen("results")} disabled={!activeEntities}><Search size={19} /><span>Nearby</span></button>
            <button className={"bottomNav__btn" + (screen === "history" ? " isOn" : "")} onClick={() => setScreen("history")}><Clock size={19} /><span>Requests</span></button>
            <button className={"bottomNav__btn" + (screen === "profile" ? " isOn" : "")} onClick={() => setScreen("profile")}><User size={19} /><span>Profile</span></button>
          </nav>
        )}

        {persona === "provider" && showBottomNavProvider && (
          <nav className="bottomNav">
            <button className={"bottomNav__btn" + (providerScreen === "dashboard" ? " isOn" : "")} onClick={() => setProviderScreen("dashboard")}><LayoutGrid size={19} /><span>Dashboard</span></button>
            <button className={"bottomNav__btn" + (providerScreen === "requests" ? " isOn" : "")} onClick={() => setProviderScreen("requests")}><Bell size={19} /><span>Requests</span></button>
            <button className={"bottomNav__btn" + (providerScreen === "history" ? " isOn" : "")} onClick={() => setProviderScreen("history")}><Clock size={19} /><span>History</span></button>
            <button className={"bottomNav__btn" + (providerScreen === "profile" ? " isOn" : "")} onClick={() => setProviderScreen("profile")}><User size={19} /><span>Profile</span></button>
          </nav>
        )}
      </div>

      {demoOpen && <DemoMode onClose={() => setDemoOpen(false)} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CSS                                                                  */
/* ------------------------------------------------------------------ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

.nnRoot {
  --ink: #14231F;
  --paper: #F5F7F1;
  --card: #FFFFFF;
  --amber: #FF9F1C;
  --amber-deep: #E07A00;
  --teal: #0F3B36;
  --teal-soft: #E4ECE8;
  --muted: #6B8880;
  --danger: #D64550;
  --danger-soft: #FBE6E7;
  --success: #2F9E44;
  --success-soft: #E5F5E8;
  --line: #DCE3DD;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  color: var(--ink);
  display: flex;
  justify-content: center;
  width: 100%;
}

.nnRoot * { box-sizing: border-box; }
.nnRoot button { font-family: inherit; cursor: pointer; }
.nnRoot input { font-family: inherit; }
.nnRoot :focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }

.appShell {
  width: 100%;
  max-width: 480px;
  min-height: 640px;
  background: var(--paper);
  border-radius: 20px;
  border: 1px solid var(--line);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: 0 1px 2px rgba(20,35,31,0.06);
}

@media (min-width: 760px) {
  .appShell { max-width: 720px; min-height: 720px; }
}

.appTopbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: var(--teal);
  color: #fff;
  flex-shrink: 0;
}
.appTopbar__brand { font-weight: 700; font-size: 17px; letter-spacing: -0.02em; }
.appTopbar__right { display: flex; align-items: center; gap: 8px; }
.demoBtn {
  display: flex; align-items: center; gap: 5px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.25);
  color: #fff; font-size: 11px; font-weight: 600;
  padding: 6px 10px; border-radius: 999px;
}
.demoBtn:hover { background: rgba(255,255,255,0.2); }
.personaTag {
  font-size: 10px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
  background: var(--amber); color: #3A2400;
  padding: 5px 9px; border-radius: 999px;
}
.personaTag--provider { background: #fff; color: var(--teal); }

.appBody { flex: 1; overflow-y: auto; display: flex; flex-direction: column; }
.screen { padding: 18px 18px 90px; display: flex; flex-direction: column; gap: 16px; flex: 1; }

/* ---------- home / hero ---------- */
.locRow { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); font-weight: 500; }
.hero { display: flex; flex-direction: column; gap: 12px; padding: 6px 0 10px; }
.hero__logo { font-weight: 700; font-size: 15px; color: var(--muted); letter-spacing: 0.02em; }
.hero__title { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; margin: 0; line-height: 1.15; }
.hero__sub { font-size: 14px; color: var(--muted); margin: 0; line-height: 1.5; max-width: 40ch; }

.needForm { display: flex; flex-direction: column; gap: 10px; margin-top: 6px; }
.needForm__field {
  display: flex; align-items: center; gap: 8px;
  background: var(--card); border: 1.5px solid var(--line); border-radius: 16px;
  padding: 6px 6px 6px 16px;
}
.needForm__field:focus-within { border-color: var(--teal); }
.needForm__input { flex: 1; border: none; outline: none; background: transparent; font-size: 15px; padding: 10px 0; color: var(--ink); }
.needForm__input::placeholder { color: #9BAAA4; }
.micBtn {
  flex-shrink: 0; width: 40px; height: 40px; border-radius: 12px; border: none;
  background: var(--teal-soft); color: var(--teal); display: flex; align-items: center; justify-content: center;
}
.micBtn--live { background: var(--danger); color: #fff; animation: pulseMic 1s infinite; }
@keyframes pulseMic { 0%,100% { box-shadow: 0 0 0 0 rgba(214,69,80,0.4);} 50% { box-shadow: 0 0 0 8px rgba(214,69,80,0);} }
.listeningRow { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--danger); font-weight: 600; }
.listeningDot { width: 8px; height: 8px; border-radius: 50%; background: var(--danger); animation: blinkDot 1s infinite; }
@keyframes blinkDot { 50% { opacity: 0.3; } }

.rotator { font-size: 12.5px; color: var(--muted); min-height: 18px; display: flex; gap: 6px; }
.rotator__prefix { font-weight: 600; }
.rotator__text { animation: fadeSlide 0.4s ease; font-style: italic; }
@keyframes fadeSlide { from { opacity: 0; transform: translateY(3px);} to { opacity:1; transform: translateY(0);} }

.popularSection__head { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); margin-bottom: 10px; }
.popularGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
@media (min-width: 760px) { .popularGrid { grid-template-columns: repeat(5, 1fr); } }
.popularChip {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 12px 6px;
  font-size: 11.5px; font-weight: 600; color: var(--ink);
}
.popularChip:hover { border-color: var(--teal); }
.popularChip__emoji { font-size: 20px; }

/* ---------- buttons ---------- */
.btn { border-radius: 12px; padding: 12px 16px; font-size: 14px; font-weight: 600; border: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 0.1s ease, opacity 0.15s ease; }
.btn:active { transform: scale(0.98); }
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
.btn--block { width: 100%; }
.btn--sm { padding: 8px 12px; font-size: 12.5px; border-radius: 10px; }
.btn--primary { background: var(--teal); color: #fff; }
.btn--primary:hover:not(:disabled) { background: #0B2E29; }
.btn--secondary { background: var(--teal-soft); color: var(--teal); }
.btn--ghost { background: var(--card); color: var(--ink); border: 1px solid var(--line); }
.btn--danger { background: var(--danger-soft); color: var(--danger); }

/* ---------- ticket / stamp ---------- */
.parsingScreen { align-items: center; justify-content: center; padding-top: 30px; gap: 22px; }
.parsingScreen__quote { font-size: 15px; font-style: italic; color: var(--muted); text-align: center; }
.parsingScreen__status { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--teal); }
.spin { animation: spin 0.9s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.ticket {
  width: 100%; max-width: 300px; background: var(--card); border-radius: 4px;
  border: 1.5px dashed var(--line);
  padding: 16px 18px 20px;
  position: relative;
  transform: rotate(-0.6deg);
}
.ticket--compact { max-width: 260px; }
.ticket__top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1.5px dashed var(--line); padding-bottom: 10px; }
.ticket__brand { font-family: 'Space Mono', monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; color: var(--teal); }
.ticket__tag { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--muted); }
.ticket__body { display: flex; flex-direction: column; gap: 8px; }
.stampRow { display: flex; justify-content: space-between; align-items: baseline; opacity: 0; transform: translateY(4px) rotate(-1deg); transition: opacity 0.35s ease, transform 0.35s ease; }
.stampRow--ready { opacity: 1; transform: translateY(0) rotate(0deg); }
.stampRow__label { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 0.04em; }
.stampRow__value { font-family: 'Space Mono', monospace; font-size: 12.5px; font-weight: 700; color: var(--amber-deep); }
.ticket__perf {
  position: absolute; bottom: -6px; left: 0; right: 0; height: 12px;
  background: radial-gradient(circle, var(--paper) 45%, transparent 46%);
  background-size: 12px 12px; background-position: -2px 0;
}

/* ---------- top row / results ---------- */
.topRow { display: flex; align-items: center; gap: 10px; }
.iconBtn { width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); display: flex; align-items: center; justify-content: center; color: var(--ink); flex-shrink: 0; }
.iconBtn--accent { background: var(--teal); color: #fff; border: none; }
.topRow__title { flex: 1; min-width: 0; }
.topRow__eyebrow { font-size: 11px; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }
.topRow__heading { font-size: 18px; font-weight: 700; letter-spacing: -0.01em; }

.viewToggle { display: flex; gap: 6px; }
.viewToggle__btn { display: flex; align-items: center; gap: 5px; padding: 7px 12px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); font-size: 12.5px; font-weight: 600; color: var(--muted); }
.viewToggle__btn--on { background: var(--teal); color: #fff; border-color: var(--teal); }
@media (min-width: 760px) { .viewToggle { display: none; } }

.resultsSplit { display: flex; flex-direction: column; gap: 14px; }
@media (min-width: 760px) { .resultsSplit { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; } }
.resultsSplit__list { display: flex; flex-direction: column; gap: 10px; }
.resultsSplit__map { display: flex; flex-direction: column; gap: 10px; }
.isOffMobile { display: none; }
@media (min-width: 760px) { .isOffMobile { display: flex; } }

.pcard { display: flex; gap: 12px; background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px; }
.pcard__avatar { width: 42px; height: 42px; border-radius: 11px; background: var(--teal-soft); display: flex; align-items: center; justify-content: center; font-size: 19px; flex-shrink: 0; }
.pcard__main { flex: 1; min-width: 0; }
.pcard__nameRow { display: flex; align-items: center; gap: 5px; }
.pcard__name { font-weight: 700; font-size: 14px; }
.verifiedIcon { color: var(--teal); flex-shrink: 0; }
.pcard__meta { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--muted); margin-top: 3px; flex-wrap: wrap; }
.starRow { display: flex; align-items: center; gap: 3px; color: var(--amber-deep); font-weight: 700; }
.dot { opacity: 0.5; }
.openTag { color: var(--success); font-weight: 600; }
.closedTag { color: var(--danger); font-weight: 600; }
.pcard__price { font-size: 12px; color: var(--ink); font-weight: 600; margin-top: 4px; }
.pcard__actions { display: flex; flex-direction: column; gap: 6px; flex-shrink: 0; }
.pcard__requested { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: var(--success); background: var(--success-soft); padding: 7px 10px; border-radius: 10px; white-space: nowrap; }
.pcard__requested--lg { padding: 12px 16px; border-radius: 12px; font-size: 13px; justify-content: center; }

.mapWrap { position: relative; width: 100%; height: 220px; background: var(--teal-soft); border-radius: 14px; overflow: hidden; border: 1px solid var(--line); }
.mapGrid { position: absolute; inset: 0; background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 24px 24px; opacity: 0.5; }
.mapUser { position: absolute; bottom: 14px; left: 14px; display: flex; align-items: center; gap: 6px; }
.mapUser__dot { width: 12px; height: 12px; border-radius: 50%; background: var(--teal); border: 2px solid #fff; position: relative; }
.mapUser__pulse { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: var(--teal); opacity: 0.4; animation: mapPulse 1.8s infinite; }
@keyframes mapPulse { 0% { transform: scale(1); opacity: 0.4; } 100% { transform: scale(2.6); opacity: 0; } }
.mapUser__label { font-size: 11px; font-weight: 700; background: #fff; padding: 3px 7px; border-radius: 999px; }
.mapPin { position: absolute; transform: translate(-50%, -100%); background: none; border: none; color: var(--amber-deep); filter: drop-shadow(0 1px 1px rgba(0,0,0,0.15)); }
.mapPin--active { color: var(--danger); z-index: 2; }
.mapCard { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px; }
.mapCard__row { display: flex; align-items: center; gap: 5px; margin-bottom: 4px; }
.mapCard__name { font-weight: 700; font-size: 14px; }
.mapCard__actions { display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap; }

.emptyState { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 40px 20px; }
.emptyState--sm { padding: 24px 12px; }
.emptyState__emoji { font-size: 28px; }
.emptyState__title { font-weight: 700; font-size: 14px; }
.emptyState__sub { font-size: 12.5px; color: var(--muted); max-width: 28ch; }

/* ---------- provider detail ---------- */
.detailHero { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 10px 0; }
.detailHero__avatar { width: 64px; height: 64px; border-radius: 18px; background: var(--teal-soft); display: flex; align-items: center; justify-content: center; font-size: 30px; margin-bottom: 4px; }
.detailHero__name { font-weight: 700; font-size: 18px; }
.detailHero__meta { justify-content: center; }
.verifiedBadge { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; color: var(--teal); background: var(--teal-soft); padding: 5px 10px; border-radius: 999px; margin-top: 4px; }

.statGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.statGrid__cell { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 12px 8px; text-align: center; }
.statGrid__value { font-weight: 700; font-size: 14px; }
.statGrid__label { font-size: 10.5px; color: var(--muted); margin-top: 2px; }

.detailActions { display: flex; flex-direction: column; gap: 8px; margin-top: auto; }

/* ---------- request / timeline ---------- */
.reqCard { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 6px; }
.reqCard__badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; padding: 6px 11px; border-radius: 999px; width: fit-content; }
.reqCard__badge--amber { background: #FFF3E0; color: var(--amber-deep); }
.reqCard__badge--success { background: var(--success-soft); color: var(--success); }
.reqCard__badge--danger { background: var(--danger-soft); color: var(--danger); }
.reqCard__badge--muted { background: var(--teal-soft); color: var(--muted); }
.reqCard__provider { font-weight: 700; font-size: 17px; margin-top: 8px; }
.reqCard__item { font-size: 13.5px; color: var(--muted); }
.reqCard__note { font-size: 12.5px; color: var(--ink); background: var(--paper); padding: 8px 10px; border-radius: 10px; margin-top: 4px; }

.timeline { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.timeline__step { display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: var(--muted); font-weight: 600; }
.timeline__dot { width: 9px; height: 9px; border-radius: 50%; background: var(--line); flex-shrink: 0; }
.timeline__step--done .timeline__dot { background: var(--success); }
.timeline__step--done { color: var(--ink); }
.timeline__step--current .timeline__dot { background: var(--amber); box-shadow: 0 0 0 3px #FFF3E0; }
.timeline__step--current { color: var(--ink); }

/* ---------- connected / chat ---------- */
.connectedBanner { display: flex; align-items: center; gap: 6px; width: fit-content; background: var(--success-soft); color: var(--success); font-weight: 700; font-size: 12px; padding: 6px 11px; border-radius: 999px; }
.callPanel { display: flex; flex-direction: column; align-items: center; gap: 8px; background: var(--teal); color: #fff; border-radius: 16px; padding: 20px; }
.chatWrap { display: flex; flex-direction: column; gap: 10px; background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 12px; flex: 1; }
.chatMessages { display: flex; flex-direction: column; gap: 8px; min-height: 120px; }
.chatBubble { max-width: 78%; padding: 9px 12px; border-radius: 14px; font-size: 13px; line-height: 1.4; }
.chatBubble--them { background: var(--paper); align-self: flex-start; border-bottom-left-radius: 4px; }
.chatBubble--user { background: var(--teal); color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
.chatForm { display: flex; gap: 8px; border-top: 1px solid var(--line); padding-top: 10px; }
.chatForm__input { flex: 1; border: 1px solid var(--line); border-radius: 999px; padding: 9px 14px; font-size: 13px; outline: none; }
.chatForm__input:focus { border-color: var(--teal); }

/* ---------- history / profile ---------- */
.historyList { display: flex; flex-direction: column; gap: 8px; }
.historyRow { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 11px 12px; }
.historyRow__emoji { font-size: 18px; }
.historyRow__main { flex: 1; min-width: 0; }
.historyRow__title { font-weight: 600; font-size: 13.5px; }
.historyRow__sub { font-size: 11.5px; color: var(--muted); margin-top: 1px; }
.pill { font-size: 10.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px; white-space: nowrap; }
.pill--amber { background: #FFF3E0; color: var(--amber-deep); }
.pill--success { background: var(--success-soft); color: var(--success); }
.pill--danger { background: var(--danger-soft); color: var(--danger); }
.pill--muted { background: var(--teal-soft); color: var(--muted); }

.profileCard { display: flex; align-items: center; gap: 12px; }
.profileCard__avatar { width: 52px; height: 52px; border-radius: 50%; background: var(--teal); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 20px; }
.profileCard__name { font-weight: 700; font-size: 16px; }
.profileCard__sub { font-size: 12.5px; color: var(--muted); }
.settingsList { display: flex; flex-direction: column; gap: 6px; }
.settingsList__row { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; font-size: 13.5px; font-weight: 600; }
.personaSwitch { margin-top: 8px; }

/* ---------- provider screens ---------- */
.providerScreen { padding-bottom: 90px; }
.providerGreeting { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.providerGreeting__hi { font-size: 18px; font-weight: 700; }
.providerGreeting__biz { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
.availToggle { display: flex; align-items: center; gap: 6px; padding: 8px 13px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); font-size: 12px; font-weight: 700; color: var(--muted); }
.availToggle__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--muted); }
.availToggle--on { background: var(--success-soft); color: var(--success); border-color: transparent; }
.availToggle--on .availToggle__dot { background: var(--success); }
.sectionLabel { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); margin: 6px 0 -6px; }

.notifyCard { background: var(--card); border: 1.5px solid var(--amber); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 5px; animation: notifyIn 0.4s ease; }
.notifyCard--accepted { border-color: var(--success); }
@keyframes notifyIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
.notifyCard__head { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; color: var(--amber-deep); text-transform: uppercase; letter-spacing: 0.03em; }
.notifyCard__head--success { color: var(--success); }
.notifyCard__item { font-size: 15px; font-weight: 700; }
.notifyCard__meta { font-size: 12px; color: var(--muted); }
.notifyCard__actions { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.demoNotify { max-width: 260px; margin: 0 auto; }

/* ---------- bottom nav ---------- */
.bottomNav { position: absolute; bottom: 0; left: 0; right: 0; display: flex; background: var(--card); border-top: 1px solid var(--line); padding: 8px 6px calc(8px + env(safe-area-inset-bottom)); }
.bottomNav__btn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: none; border: none; color: var(--muted); font-size: 10px; font-weight: 600; padding: 6px 0; border-radius: 10px; }
.bottomNav__btn.isOn { color: var(--teal); }
.bottomNav__btn:disabled { opacity: 0.35; }

/* ---------- demo mode ---------- */
.demoOverlay { position: fixed; inset: 0; background: rgba(20,35,31,0.72); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 20px; }
.demoFrame { width: 100%; max-width: 340px; background: var(--card); border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 16px; position: relative; max-height: 90vh; overflow-y: auto; }
.demoFrame__close { position: absolute; top: 12px; right: 12px; }
.demoFrame__visual { min-height: 140px; display: flex; align-items: center; justify-content: center; background: var(--paper); border-radius: 14px; padding: 18px; }
.demoLogo { font-weight: 700; font-size: 26px; color: var(--teal); letter-spacing: -0.02em; }
.demoMock { width: 100%; display: flex; flex-direction: column; gap: 8px; }
.demoMock__bar { font-size: 11px; color: var(--muted); font-weight: 600; }
.demoMock__box { background: var(--card); border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; font-size: 13px; color: var(--muted); }
.demoMock__box--filled { color: var(--ink); font-weight: 600; border-color: var(--teal); }
.demoMock--map { display: flex; gap: 16px; justify-content: center; color: var(--amber-deep); }
.demoMock__row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 600; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.demoMontage { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; font-size: 13px; font-weight: 700; }
.demoMontage span { background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 7px 12px; }
.demoFrame__caption { text-align: center; }
.demoFrame__title { font-weight: 700; font-size: 16px; }
.demoFrame__sub { font-size: 12.5px; color: var(--muted); margin-top: 4px; }
.demoFrame__dots { display: flex; justify-content: center; gap: 5px; flex-wrap: wrap; }
.demoDot { width: 6px; height: 6px; border-radius: 50%; background: var(--line); border: none; padding: 0; }
.demoDot--on { background: var(--teal); width: 16px; border-radius: 4px; }
.demoFrame__controls { display: flex; align-items: center; justify-content: center; gap: 14px; }
`;
