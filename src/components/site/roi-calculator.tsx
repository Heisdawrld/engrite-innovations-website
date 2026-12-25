"use client";

import { useMemo, useState } from "react";
import { useCurrency } from "@/components/providers/currency-provider";

const DEFAULT_GROSS_YIELD = 14;
const DEFAULT_MANAGEMENT_FEE = 15;

const PROPERTY_PRESETS = [
  { label: "Sinai Spaces", price: 20_000_000 },
  { label: "Crest Studio", price: 60_000_000 },
  { label: "Crest Mini", price: 90_000_000 },
  { label: "Sinai Residence", price: 100_000_000 },
];

export function ROICalculator() {
  const { format, currency } = useCurrency();
  const [purchasePrice, setPurchasePrice] = useState(20_000_000);
  const [grossYieldPct, setGrossYieldPct] = useState(DEFAULT_GROSS_YIELD);
  const [managementFeePct, setManagementFeePct] = useState(DEFAULT_MANAGEMENT_FEE);
  const [leaseYears, setLeaseYears] = useState(17);

  const calculations = useMemo(() => {
    const grossAnnualIncome = purchasePrice * (grossYieldPct / 100);
    const managementCosts = grossAnnualIncome * (managementFeePct / 100);
    const netAnnualIncome = grossAnnualIncome - managementCosts;
    const totalNetIncome = netAnnualIncome * leaseYears;
    const netYieldPct = grossYieldPct * (1 - managementFeePct / 100);
    const costRecoveryYears =
      netAnnualIncome > 0 ? purchasePrice / netAnnualIncome : Infinity;

    return {
      grossAnnualIncome,
      netAnnualIncome,
      totalNetIncome,
      netYieldPct,
      costRecoveryYears,
    };
  }, [grossYieldPct, leaseYears, managementFeePct, purchasePrice]);

  const formatSafe = (value: number) =>
    Number.isFinite(value) ? format(value) : "—";

  return (
    <div className="border border-white/12 bg-white/[0.03] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-5">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9be15d]">
            Return Estimator
          </div>
          <h3 className="mt-1 font-serif text-2xl text-white">
            Model a Rental Scenario
          </h3>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-white/40">
          Figures in {currency}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PROPERTY_PRESETS.map((property) => (
          <button
            key={property.label}
            type="button"
            onClick={() => setPurchasePrice(property.price)}
            className={`border px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
              purchasePrice === property.price
                ? "border-[#9be15d] bg-[#9be15d] text-[#071128]"
                : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/30 hover:text-white"
            }`}
          >
            {property.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="purchase-price"
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55"
            >
              Purchase Price
            </label>
            <span className="font-serif text-lg text-[#9be15d]">
              {formatSafe(purchasePrice)}
            </span>
          </div>
          <input
            id="purchase-price"
            type="range"
            min={20_000_000}
            max={150_000_000}
            step={1_000_000}
            value={purchasePrice}
            onChange={(event) => setPurchasePrice(Number(event.target.value))}
            className="w-full accent-[#9be15d]"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="gross-yield"
                className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/55"
              >
                Gross Yield
              </label>
              <span className="font-serif text-base text-white">
                {grossYieldPct.toFixed(1)}%
              </span>
            </div>
            <input
              id="gross-yield"
              type="range"
              min={5}
              max={20}
              step={0.5}
              value={grossYieldPct}
              onChange={(event) => setGrossYieldPct(Number(event.target.value))}
              className="w-full accent-[#9be15d]"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="management-fee"
                className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/55"
              >
                Mgmt. Cost
              </label>
              <span className="font-serif text-base text-white">
                {managementFeePct}%
              </span>
            </div>
            <input
              id="management-fee"
              type="range"
              min={0}
              max={30}
              step={1}
              value={managementFeePct}
              onChange={(event) => setManagementFeePct(Number(event.target.value))}
              className="w-full accent-[#9be15d]"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="lease-years"
                className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/55"
              >
                Horizon
              </label>
              <span className="font-serif text-base text-white">
                {leaseYears} yrs
              </span>
            </div>
            <input
              id="lease-years"
              type="range"
              min={5}
              max={17}
              step={1}
              value={leaseYears}
              onChange={(event) => setLeaseYears(Number(event.target.value))}
              className="w-full accent-[#9be15d]"
            />
          </div>
        </div>
      </div>

      <div className="mt-7 border-t border-white/10 pt-6">
        <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
          Modeled Net Annual Income ({calculations.netYieldPct.toFixed(1)}% net)
        </div>
        <div className="mt-1 font-serif text-3xl text-[#9be15d] sm:text-4xl">
          {formatSafe(calculations.netAnnualIncome)}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-px bg-white/10">
          <div className="bg-[#0a1733] p-4">
            <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
              {leaseYears}-Year Cumulative Net
            </div>
            <div className="mt-1 font-serif text-xl text-white">
              {formatSafe(calculations.totalNetIncome)}
            </div>
          </div>
          <div className="bg-[#0a1733] p-4">
            <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
              Simple Payback
            </div>
            <div className="mt-1 font-serif text-xl text-white">
              {Number.isFinite(calculations.costRecoveryYears)
                ? `${calculations.costRecoveryYears.toFixed(1)} years`
                : "—"}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[10px] leading-relaxed text-white/40">
        Scenario only—not a forecast or guarantee. Excludes vacancy, maintenance,
        taxes, financing, and inflation. Obtain independent legal and financial advice.
      </p>
    </div>
  );
}
