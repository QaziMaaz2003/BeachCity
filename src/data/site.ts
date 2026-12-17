// Content sourced from https://www.beachcitylift.com/

export const unsplash = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

export const photos = {
  warehouse: "1586528116311-ad8dd3c8310d",
  emptyWarehouse: "1565610222536-ef125c59da2e",
  logistics: "1565793298595-6a879b1d9492",
  boxes: "1580674285054-bed31e145f59",
  technician: "1581091226825-a6a2a5aee158",
  worker: "1621905252507-b35492cc74b4",
  workshop: "1530046339160-ce3e530c7d2f",
  field: "1592982537447-7440770cbfc9",
  crops: "1625246333195-78d9c38ad449",
  truck: "1601584115197-04ecc0da31d7",
  port: "1578575437130-527eed3abbec",
  construction: "1541888946425-d81bb19240f5",
  team: "1521737604893-d14cc237f11d",
  contract: "1450101499163-c8848c66ca85",
  building: "1486406146926-c627a92ad1ab",
  welder: "1504917595217-d4dc5ebe6122",
  engineer: "1581094794329-c8112a89af12",
  phone: "1423666639041-f56000c27a9a",
  officeBuilding: "1560179707-f14e90ef3623",
};

export const company = {
  name: "Beach City Lift, Inc.",
  short: "Beach City Lift",
  since: 1981,
  phone: "(714) 892-8311",
  phoneHref: "tel:+17148928311",
  email: "sales@beachcitylift.com",
  website: "https://www.beachcitylift.com",
  hours: [
    { day: "Monday - Friday", time: "7:00 am - 3:30 pm PDT" },
    { day: "Saturday", time: "CLOSED" },
    { day: "Sunday", time: "CLOSED" },
  ],
  social: {
    youtube: "https://www.youtube.com/@BeachCityLiftInc",
    instagram: "https://www.instagram.com/beachcitylift/",
    tiktok: "https://www.tiktok.com/@beachcitylift",
  },
  rentalSite: "https://www.bclrents.com/",
};

export const locations = [
  {
    name: "California (Main Office)",
    city: "Garden Grove, CA",
    address: "11330 Markon Drive, Garden Grove, CA 92841",
    phone: "(714) 892-8311",
    email: "sales@beachcitylift.com",
    note: "Headquarters — primary dealer for Los Angeles & Orange County.",
    image: photos.officeBuilding,
  },
  {
    name: "Phoenix Office",
    city: "Phoenix, AZ",
    address: "3455 S 36th St, Phoenix, AZ 85040",
    phone: "(602) 437-2345",
    email: "support@azbestequs.com",
    note: "Arizona's Best Equipment Inc.",
    image: photos.logistics,
  },
  {
    name: "Safford Office",
    city: "Safford, AZ",
    address: "821 W Thatcher Blvd, Safford, AZ 85546",
    phone: "(520) 839-2584",
    email: "drew@azbestequs.com",
    note: "Serving southeastern Arizona.",
    image: photos.field,
  },
  {
    name: "Las Vegas Office",
    city: "Las Vegas, NV",
    address: "2750 W Brooks #114, Las Vegas, NV 89032",
    phone: "(725) 255-6161",
    email: "rent@azbestequs.com",
    note: "Rentals and support for Southern Nevada.",
    image: photos.port,
  },
];

// Navbar order: Aerial Lift Sales, Forklift Sales, Tractor Sales (Sales sub-pages shown directly), Service, Rent, Location, Contact, Financial Documents.
// The Equipments section (/equipments) is built but hidden from the navbar for now.
export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navItems: NavItem[] = [
  { label: "Aerial Lift Sales", href: "/sales/aerial-lift" },
  { label: "Forklift Sales", href: "/sales/forklift" },
  { label: "Tractor Sales", href: "/sales/tractors" },
  { label: "Certified Pre-Owned", href: "/certified-pre-owned" },
  { label: "Service", href: "/service" },
  { label: "Rent", href: "/rent" },
  { label: "Location", href: "/locations" },
  { label: "Contact", href: "/contact" },
  { label: "Financial Documents", href: "/financial-documents" },
];

export const stats: { value: number; label: string; plain?: boolean; suffix?: string }[] = [
  { value: 1981, label: "Serving Orange County since", plain: true },
  { value: 4, label: "Office locations" },
  { value: 6, label: "Authorized brand partners" },
  { value: 1, label: "Business day quote response" },
];

export const services = [
  {
    title: "Sales",
    href: "/sales",
    image: photos.warehouse,
    text: "New Tailift equipment, used equipment, financing, and new inventory added daily.",
    points: ["New Tailift equipment", "Used equipment", "Financing available", "New inventory daily"],
  },
  {
    title: "Rentals",
    href: "/rent",
    image: photos.boxes,
    text: "Daily, weekly and monthly rates with reduced long-term pricing.",
    points: ["Daily / weekly / monthly rates", "Reduced long-term rates", "Material handling accessories for rent", "Financing available"],
  },
  {
    title: "Maintenance",
    href: "/service",
    image: photos.technician,
    text: "Preventative maintenance and fast, on-site service calls.",
    points: ["Periodic oil changes & inspections", "Reduced prices on 1-year service agreements", "Fast emergency response", "On-site repairs"],
  },
];

export const brands = [
  {
    name: "Tailift",
    blurb:
      "Established in 1973 in Taiwan, with 3 factories and a presence in over 50 countries. Tailift USA is the U.S. distributor, and shares ownership with Toyota Industries Group since 2015.",
  },
  { name: "JLG", blurb: "Industry-leading boom lifts, scissor lifts, telehandlers and vertical lifts." },
  { name: "Xilin", blurb: "Xilin America — dependable material handling equipment." },
  { name: "Combilift", blurb: "Lifting innovation — multi-directional forklifts and long-load handling." },
  { name: "IMER", blurb: "IMER Group — scissor lifts and construction equipment." },
  { name: "Aisle Master", blurb: "Narrow-aisle, multi-directional forklifts." },
];

export const serviceOfferings = [
  {
    title: "Preventative Maintenance Services",
    text: "Periodic oil changes and full forklift inspections keep your fleet running. Reduced prices are available on 1-year service agreements.",
    image: photos.technician,
  },
  {
    title: "On-Demand Forklift Repairs",
    text: "Fast emergency response and on-site repairs by trained technicians — in our shop and in the field.",
    image: photos.workshop,
  },
  {
    title: "Transport of Forklifts",
    text: "Fast local delivery and pickup of forklifts and equipment throughout Orange County and Los Angeles.",
    image: photos.truck,
  },
  {
    title: "OSHA Forklift Certification School",
    text: "Cal/OSHA-compliant forklift safety certification. About 2.5 hours, certification issued the same day, offered in English and Spanish.",
    image: photos.worker,
  },
];

// Rental fleet shown on /rent (names from beachcitylift.com/forklift-rentals; photos are our own local product images).
const fk = (slug: string) => `/products/forklifts/${slug}/0.webp`;
const ae = (id: number) => `/products/aerial/${id}.webp`;
export const rentalItems = [
  { name: "Doc Stocker", image: fk("t-ctd") },
  { name: "3000 lbs Capacity Electric Forklift", image: fk("z-series-zfbt18-20") },
  { name: "5000 lbs Capacity Propane Forklift", image: fk("z-series-pfg18-36") },
  { name: "Reach Truck", image: fk("t-cpd") },
  { name: "Scissor Lift - 22 ft Working Platform", image: ae(149766) },
  { name: "Articulating Boom Lift", image: ae(142273) },
  { name: "5000 lbs Capacity Electric Forklift", image: fk("z-series-zfb15-35") },
  { name: "6000 lbs Capacity Propane Forklift", image: fk("z-series-pfg18c-30c") },
  { name: "Single Reach Truck", image: fk("t-cqdh") },
  { name: "Scissor Lift - 25 ft Working Platform", image: ae(149764) },
  { name: "Telehandler", image: ae(146631) },
  { name: "8000 lbs Capacity Electric Forklift", image: fk("new-energy-truck") },
  { name: "Order Picker", image: fk("t-ops") },
  { name: "Double Reach Truck", image: fk("vna-trucks") },
  { name: "Pallet Jack", image: fk("cbd18kd") },
];

export const faqs = [
  { q: "Does Beach City Lift include services on rentals?", a: "Yes. BCL provides service support for all rental equipment for the duration of use." },
  { q: "Does Beach City Lift provide mobile service?", a: "Yes. BCL offers mobile service so equipment is serviced promptly, wherever needed." },
  { q: "Can I schedule a demo or test drive before purchasing a forklift?", a: "Yes. You can schedule a demo or test drive." },
  { q: "Can an individual get a forklift safety certification without a driver's license?", a: "Yes. A driver's license is not a requirement, since the focus is on operating equipment safely rather than driving on public roads." },
  { q: "Does BCL offer the forklift certification course in Spanish?", a: "Yes, courses are offered in Spanish." },
  { q: "How long is the OSHA Safety Certification course?", a: "About 2.5 hours, with certification issued the same day." },
  { q: "Do I need to renew a Forklift Safety Certification?", a: "Yes. Renewal is required every three years." },
  { q: "What types of forklifts are available and what are their uses?", a: "Propane and electric, multi-directional, telehandlers, electric scissor lifts, pallet jacks, and more. Our team assesses your requirements for indoor/outdoor use, narrow aisles, or heavy loads." },
];

export const featuredDeals = [
  { tag: "Lease Special", name: "Tailift ZFBT20-L (a Toyota Industries product)", price: "$539", unit: "/ month" },
  { tag: "Refurbished", name: "Skytrack 3219 Scissor Lift", price: "$7,500", unit: "" },
  { tag: "Special Offer", name: "JLG G5-18A Telehandler", price: "$85,682", unit: "" },
];

export const promotions = {
  lease: ["ZFBT18-L", "ZFBT20-L", "ZFB25C", "PFG25", "PFG25C", "PFG36HD"],
  special: [
    { name: "T-CQDH18", details: "Call for pricing" },
    { name: "JLG G5-18A Telehandler / JLG 340AJ HC3", details: "Capacity 1,000 lbs · Max height 45 ft · Diesel — call for pricing!" },
  ],
  refurbished: [
    { name: "2014 Skyjack 3219 Scissor Lift", details: "550 lbs · 25 ft · Electric" },
    { name: "2021 Crown RC5545-40", details: "4,000 lbs · Electric" },
    { name: "2019 Unicarrier BXC50N", details: "5,000 lbs · Electric" },
    { name: "2016 Yale NR045EB Reach Truck", details: "4,500 lbs · 36V lead acid" },
    { name: "2016 Mitsubishi FB16PNT", details: "3,000 lbs · Electric" },
  ],
};

export const financeDocs = [
  {
    title: "Credit Application - Taycor",
    file: "Taycor Payment QuickApp final - Beach City Lift.pdf",
    href: "https://www.beachcitylift.com/_files/ugd/1701d2_f2e46ae7b940418fb6fbf8decc32f898.pdf",
  },
  {
    title: "Credit Application - US Bank",
    file: "DFS Credit Application (12.22).pdf",
    href: "https://www.beachcitylift.com/_files/ugd/1701d2_3e16333b01eb4a6ea36ea49cb281c3c4.pdf",
  },
  {
    title: "Credit Application - On Account",
    file: "CREDIT APPLICATION-ON ACCOUNT.pdf",
    href: "https://www.beachcitylift.com/_files/ugd/399ec0_c9ce55bccf0c4d5a9b57f8bda2b5db84.pdf",
  },
  {
    title: "Terms and Conditions",
    file: "CUSTOMER TERMS AND CONDITIONS.pdf",
    href: "https://www.beachcitylift.com/_files/ugd/1701d2_8566707058074508a42e3aa430b37626.pdf",
  },
];

export const resources = [
  { title: "Forks", href: "https://www.forks.com/en-us/", items: ["Big Forks", "FTP Forks", "Peek-a-boo forks", "Telescopic Forks", "Fork Extensions", "Fork Coatings", "Swan-neck forks", "Upside-down forks", "Special and custom forks"] },
  { title: "Forklift Attachments", href: "https://us.bolzonigroup.com/categoria.php?f=4", items: ["Paper roll clamps", "Pulp bale clamps and waste paper bale clamps", "Sideshifters", "Fork Positioners", "Multi pallet handlers", "Parallel clamps", "Carton Clamps", "Push Pulls", "Rotators"] },
  { title: "Heavy Duty Ladders", href: "https://www.ballymore.com/products/steel-rolling-ladders", items: ["Standard rolling ladders", "Weighted lockstep ladders", "All direction ladders"] },
  { title: "Drum Handling Equipment", href: "https://www.vestil.com/category.php?CID=3", items: ["Drum crushers", "Drum Carriers/Rotators", "Fork mounted Drum Lifters", "Drum Grippers"] },
  { title: "Baling Presses", href: "https://us.hsm.eu/compressing/", items: ["Vertical Baling Presses", "Horizontal Baling Presses", "Channel Balers", "Barrel Press"] },
  { title: "Trailer Hitch", href: "https://sidekickattachments.com/forklift-trailer-movers/", items: ["Trailer Mover"] },
];

export const oshaChecklist = "https://www.osha.gov/training/library/powered-industrial-trucks/checklist-0";

export const laServiceAreas = ["Long Beach, CA", "Santa Monica, CA", "Pasadena, CA", "Glendale, CA", "Torrance, CA"];

// Promotional lines shown in the home page ticker and hero badge
// (offers taken from beachcitylift.com: featured deals, promotions and the PM coupon).
export const promoLines = [
  { tag: "Lease Special", text: "Lease a Tailift ZFBT20-L electric forklift from $539/month", href: "/contact" },
  { tag: "Trade-In Rebate", text: "Trade in your old forklift for a rebate on a new one (terms apply)", href: "/contact" },
  { tag: "Save 10%", text: "10% off preventative maintenance with our PM coupon", href: "/service" },
  { tag: "Refurbished", text: "Refurbished 3219 scissor lift — only $7,500", href: "/sales" },
  { tag: "Special Offer", text: "JLG G5-18A telehandler — call for special pricing", href: "/sales/aerial-lift" },
  { tag: "Same-Day", text: "OSHA forklift certification in about 2.5 hours — English & Spanish", href: "/service#osha" },
  { tag: "Lease Offers", text: "Lease deals on ZFBT18-L, ZFB25C, PFG25, PFG25C & PFG36HD", href: "/sales" },
];
