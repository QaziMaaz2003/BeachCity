// Certified Pre-Owned inventory sourced from https://www.beachcitylift.com/certified-pre-owned-equipment
export type PreOwned = {
  name: string;
  price: string;
  power: string;
  capacity: string;
  notes?: string;
};

const CALL = "Call for Pricing";

export const preOwned: PreOwned[] = [
  { name: "Toyota 7FGCU35-BCS", price: CALL, power: "LPG", capacity: "10,000 lbs", notes: "4,787 hrs · powershift · cushion tires" },
  { name: "Crown SC5245-40", price: "$13,500", power: "Electric Lithium", capacity: "4,000 lbs", notes: "3-wheel · side shift · tilt · 3-stage mast" },
  { name: "2015 Toyota 8FGCU25", price: "$17,500", power: "Propane", capacity: "5,000 lbs", notes: "3-stage mast (187\") · side shift · forks included" },
  { name: "Hyster N45ZR2-1", price: "$17,867.17", power: "Electric", capacity: "4,500 lbs", notes: "Reach height 320\" · 36V battery (1 yr old) · 480V charger included" },
  { name: "Hyster N45ZR2-2", price: "$17,867.17", power: "Electric", capacity: "4,500 lbs", notes: "Reach height 320\" · 36V battery (1 yr old) · 480V charger included" },
  { name: "Hyster N45ZR2-3", price: "$17,867.17", power: "Electric", capacity: "4,500 lbs", notes: "Reach height 320\" · 36V battery (1 yr old) · 480V charger included" },
  { name: "Hyster N45ZR2-4", price: "$17,867.17", power: "Electric", capacity: "4,500 lbs", notes: "Reach height 320\" · 36V battery (1 yr old) · 480V charger included" },
  { name: "Hyster N45ZR2-5", price: "$17,867.17", power: "Electric", capacity: "4,500 lbs", notes: "Reach height 320\" · 36V battery (1 yr old) · 480V charger included" },
  { name: "Combilift Aisle Master 33NE", price: CALL, power: "Electric 48V lead acid", capacity: "3,300 lbs", notes: "3-stage mast · side shift" },
  { name: "2018 Toyota 8FGCU25", price: "$19,500", power: "Propane", capacity: "5,000 lbs", notes: "3-stage mast (187\") · side shift" },
  { name: "2016 Mitsubishi FB16PNT", price: "$17,500", power: "Electric 24V lead acid", capacity: "3,000 lbs", notes: "Side shift · 3-stage mast" },
  { name: "2017 Toyota 8FGCU30", price: "$28,900", power: "Propane", capacity: "6,000 lbs", notes: "3-stage mast (189\") · side shift" },
  { name: "2014 Yale NR045EB", price: "$17,868", power: "Electric", capacity: "4,500 lbs", notes: "Side shift · 3-stage mast · polyurethane tires" },
  { name: "Yale NR040AENS24TE091", price: "$10,500", power: "Electric", capacity: "4,000 lbs", notes: "Side shift · 3-stage mast" },
  { name: "2014 Skyjack 3219 (unit 1)", price: "$5,500", power: "Electric", capacity: "550 lbs", notes: "Platform height 19 ft" },
  { name: "2014 Skyjack 3219 (unit 2)", price: "$7,500", power: "Electric", capacity: "550 lbs", notes: "Platform height 19 ft" },
  { name: "2017 Toyota 8FGCU25 (42\" forks)", price: "$18,770.75", power: "Propane", capacity: "5,000 lbs", notes: "42\" forks · 3-stage mast (187\") · side shift · fork positioner" },
  { name: "2019 Unicarrier BXC50N", price: "$17,500", power: "Electric", capacity: "5,000 lbs", notes: "Side shift · 42\" forks · 3-stage mast · full suspension seat" },
  { name: "2021 Crown RC5545-40", price: "$17,500", power: "Electric", capacity: "4,000 lbs", notes: "Tilt · 42\" forks · 3-stage mast · padded lean-on support" },
  { name: "Raymond 550-OPC30TT (unit 1)", price: CALL, power: "Electric", capacity: "3,000 lbs", notes: "3-stage mast" },
  { name: "Raymond 550-OPC30TT (unit 2)", price: CALL, power: "Electric", capacity: "3,000 lbs", notes: "3-stage mast" },
  { name: "Bendi B30AC (unit 1)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Bendi B30AC (unit 2)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Bendi B30AC (unit 3)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Crown RC5525-30 (unit 1)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Crown RC5525-30 (unit 2)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Crown RC5525-30 (unit 3)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Crown SP3520-20 (unit 1)", price: CALL, power: "Electric", capacity: "3,000 lbs", notes: "493 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 2)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "291 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 3)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "297 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 4)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "302 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 5)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "128 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 6)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "520 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 7)", price: "$29,000", power: "Electric", capacity: "3,000 lbs", notes: "493 hrs · single owner · excellent condition · 208V charger" },
  { name: "Crown SP3520-20 (unit 8)", price: CALL, power: "Electric", capacity: "3,000 lbs" },
  { name: "Crown PE4500-80 (unit 1)", price: "$12,000", power: "Electric", capacity: "3,640 lbs", notes: "480 hrs" },
  { name: "Crown PE4500-80 (unit 2)", price: "$12,000", power: "Electric", capacity: "3,640 lbs", notes: "444 hrs" },
  { name: "Yale ERC040 (unit 1)", price: "$8,900", power: "Electric", capacity: "4,000 lbs", notes: "16' triple-stage mast · side-shift · auto trans" },
  { name: "Yale ERC040 (unit 2)", price: "$8,900", power: "Electric", capacity: "4,000 lbs", notes: "16' triple-stage mast · side-shift · auto trans" },
  { name: "Yale ERC040 (unit 3)", price: "$9,890", power: "Electric", capacity: "4,000 lbs", notes: "Mast 198\" · 6,274 hrs · side-shift" },
  { name: "Yale ERP030VT (unit 3)", price: "$9,890", power: "Electric", capacity: "3,000 lbs", notes: "3-wheel · heavy-duty applications · operator comfort" },
  { name: "Yale ERP030VT (unit 4)", price: "$10,890", power: "Electric", capacity: "3,000 lbs", notes: "Mast 187\" · 10,371 hrs" },
  { name: "Toyota 8FGU30", price: "$28,900", power: "Propane", capacity: "6,000 lbs", notes: "3-stage mast · side shift" },
  { name: "Toyota 8FGCU30", price: "$21,292", power: "Propane", capacity: "6,000 lbs", notes: "3-stage mast · side shift" },
  { name: "Toyota 8FBCU32", price: "$25,000", power: "Electric", capacity: "6,500 lbs", notes: "Mast 241\" · 4-stage mast · side shift · 19,885 hrs" },
  { name: "Toyota 8FGCU25", price: "$21,500", power: "Propane", capacity: "5,000 lbs", notes: "Mast 189\" · 3,364 hrs · side shift" },
  { name: "Toyota 8FBUH25", price: "$21,900", power: "Electric", capacity: "5,000 lbs", notes: "Mast 189\" · 22,079 hrs · side shift" },
  { name: "Toyota 8FBCHU25", price: "$21,900", power: "Electric", capacity: "5,000 lbs", notes: "Mast 189\" · 25,661 hrs · side shift" },
  { name: "Toyota 8FGCU25 (17,065 hrs)", price: "$19,500", power: "LPG", capacity: "5,000 lbs", notes: "Mast 189\" · 17,065 hrs · side shift" },
  { name: "Caterpillar GP25", price: "Call for more info", power: "LPG", capacity: "5,000 lbs", notes: "7,082 hrs" },
  { name: "Unicarrier MCT1B2L25S / BXC50N", price: "$19,999", power: "Electric", capacity: "5,000 lbs", notes: "Mast 187\" · 4,495 hrs · side shift" },
];
