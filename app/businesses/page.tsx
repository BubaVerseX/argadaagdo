"use client";

import { FilterBar } from "@/components/FilterBar";
import { LoadingState } from "@/components/LoadingState";
import Navbar from "@/components/Navbar";
import Notice from "@/components/Notice";
import { Pagination } from "@/components/Pagination";
import { SearchBar } from "@/components/SearchBar";
import { MapPinIcon } from "@/components/icons";
import { formatBusinessType } from "@/lib/businessTypes";
import { processExpiredMarketplace } from "@/lib/marketplaceAutomation";
import { translateUserMessage } from "@/lib/messageTranslations";
import {
  getRatingLabel,
  isOfferReservable,
  type RatingSummary,
} from "@/lib/offerLifecycle";
import { paginateItems } from "@/lib/pagination";
import { loadBusinessRatingSummaries } from "@/lib/ratings";
import { supabase } from "@/lib/supabase";
import type { Business, Offer } from "@/lib/types";
import { useLanguage } from "@/lib/useLanguage";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type BusinessSort = "rating" | "newest" | "alphabetical";
type BusinessOfferFilter = "all" | "with-offers" | "no-offers";

const BUSINESS_PAGE_SIZE = 12;
const BUSINESS_QUERY_LIMIT = 300;
const BUSINESS_OFFER_QUERY_LIMIT = 500;

function getBusinessInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return initials || "A";
}

export default function BusinessesPage() {
  const { language, t } = useLanguage();
  const isGeorgian = language === "ka";
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [ratingSummaries, setRatingSummaries] = useState<
    Record<number, RatingSummary>
  >({});
  const [search, setSearch] = useState("");
  const [businessType, setBusinessType] = useState("all");
  const [offerFilter, setOfferFilter] = useState<BusinessOfferFilter>("all");
  const [sort, setSort] = useState<BusinessSort>("rating");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBusinesses() {
      // Tidies expired offers in the background; the reads below do not wait.
      void processExpiredMarketplace();

      const [businessResult, offerResult, summaries] = await Promise.all([
        supabase
          .from("businesses")
          .select("id, name, business_type, address, approved, logo_url")
          .eq("approved", true)
          .order("id", { ascending: false })
          .limit(BUSINESS_QUERY_LIMIT),
        supabase
          .from("offers")
          .select(
            "id, business_id, title, category, price, old_price, quantity, pickup_date, pickup_start, pickup_end, reserve_until, active, status, image_url"
          )
          .eq("active", true)
          .gt("quantity", 0)
          .order("id", { ascending: false })
          .limit(BUSINESS_OFFER_QUERY_LIMIT),
        loadBusinessRatingSummaries(),
      ]);

      if (!active) return;

      if (businessResult.error || offerResult.error) {
        setMessage("Businesses could not be loaded. Please try again.");
        setBusinesses([]);
        setOffers([]);
        setLoading(false);
        return;
      }

      setBusinesses((businessResult.data || []) as Business[]);
      setOffers((offerResult.data || []) as Offer[]);
      setRatingSummaries(summaries);
      setLoading(false);
    }

    void loadBusinesses();

    return () => {
      active = false;
    };
  }, []);

  const activeOfferCountByBusiness = useMemo(() => {
    return offers.reduce<Record<number, number>>((offerMap, offer) => {
      if (isOfferReservable(offer)) {
        offerMap[offer.business_id] = (offerMap[offer.business_id] || 0) + 1;
      }

      return offerMap;
    }, {});
  }, [offers]);

  const businessTypes = useMemo(() => {
    return Array.from(
      new Set(
        businesses
          .map((business) => business.business_type?.trim())
          .filter((value): value is string => Boolean(value))
      )
    ).sort((first, second) => first.localeCompare(second));
  }, [businesses]);

  const filteredBusinesses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const matchingBusinesses = businesses.filter((business) => {
      const activeOfferCount = activeOfferCountByBusiness[business.id] || 0;
      const searchText =
        `${business.name} ${business.business_type} ${business.address}`.toLowerCase();
      const matchesSearch =
        normalizedSearch === "" || searchText.includes(normalizedSearch);
      const matchesType =
        businessType === "all" || business.business_type === businessType;
      const matchesOfferFilter =
        offerFilter === "all" ||
        (offerFilter === "with-offers" && activeOfferCount > 0) ||
        (offerFilter === "no-offers" && activeOfferCount === 0);

      return matchesSearch && matchesType && matchesOfferFilter;
    });

    return [...matchingBusinesses].sort((first, second) => {
      if (sort === "alphabetical") return first.name.localeCompare(second.name);
      if (sort === "newest") return second.id - first.id;

      const firstRating = ratingSummaries[first.id]?.average_rating || 0;
      const secondRating = ratingSummaries[second.id]?.average_rating || 0;

      if (firstRating !== secondRating) return secondRating - firstRating;
      return first.name.localeCompare(second.name);
    });
  }, [
    activeOfferCountByBusiness,
    businesses,
    businessType,
    offerFilter,
    ratingSummaries,
    search,
    sort,
  ]);

  const paginatedBusinesses = useMemo(
    () => paginateItems(filteredBusinesses, page, BUSINESS_PAGE_SIZE),
    [filteredBusinesses, page]
  );

  function resetFilters() {
    setSearch("");
    setBusinessType("all");
    setOfferFilter("all");
    setSort("rating");
    setPage(1);
  }

  return (
    <main className="app-shell">
      <Navbar />

      <section className="px-4 py-6 sm:px-6 sm:py-10 md:px-12 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="premium-surface rounded-3xl p-5 sm:rounded-3xl sm:p-8 md:rounded-3xl md:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-mint md:text-sm">
              {t("home.trustLocalBusinesses")}
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight text-cream sm:text-4xl md:text-5xl">
              {isGeorgian
                ? "აღმოაჩინე თბილისის დადასტურებული ბიზნესები"
                : "Discover verified Tbilisi businesses"}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-body md:text-lg">
              {isGeorgian
                ? "მოძებნე საცხობები, კაფეები, რესტორნები და მაღაზიები, რომლებსაც „არ გადააგდო“-ზე ლანჩ ბოქსების გამოქვეყნების უფლება აქვთ."
                : "Search bakeries, cafes, restaurants and shops that are approved to publish Lunch Boxes on ArGadaagdo."}
            </p>
          </div>

          {message && (
            <div className="mt-5">
              <Notice tone="error">
                {translateUserMessage(message, language)}
              </Notice>
            </div>
          )}

          <FilterBar
            className="mt-6"
            title={isGeorgian ? "იპოვე ბიზნესი" : "Find a business"}
            description={
              isGeorgian
                ? "მოძებნე სახელით, ტიპით ან მისამართით. დაალაგე შეფასებით, სიახლით ან ანბანის მიხედვით."
                : "Search by name, type or address. Sort by rating, newest or alphabetical."
            }
          >
            <SearchBar
              value={search}
              onChange={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder={
                isGeorgian ? "მოძებნე ბიზნესი..." : "Search businesses..."
              }
              label={isGeorgian ? "ბიზნესების ძიება" : "Search businesses"}
            />

            <select
              value={businessType}
              onChange={(event) => {
                setBusinessType(event.target.value);
                setPage(1);
              }}
              aria-label={
                isGeorgian
                  ? "ბიზნესების ფილტრი ტიპით"
                  : "Filter businesses by type"
              }
              className="premium-input px-4 py-3 font-semibold"
            >
              <option value="all">
                {isGeorgian ? "ბიზნესის ყველა ტიპი" : "All business types"}
              </option>
              {businessTypes.map((type) => (
                <option key={type} value={type}>
                  {formatBusinessType(type, language)}
                </option>
              ))}
            </select>

            <select
              value={offerFilter}
              onChange={(event) => {
                setOfferFilter(event.target.value as BusinessOfferFilter);
                setPage(1);
              }}
              aria-label={
                isGeorgian
                  ? "ბიზნესების ფილტრი შეთავაზებების ხელმისაწვდომობით"
                  : "Filter businesses by offer availability"
              }
              className="premium-input px-4 py-3 font-semibold"
            >
              <option value="all">
                {isGeorgian ? "ყველა ბიზნესი" : "All businesses"}
              </option>
              <option value="with-offers">
                {isGeorgian ? "აქტიური შეთავაზებებით" : "With active offers"}
              </option>
              <option value="no-offers">
                {isGeorgian
                  ? "აქტიური შეთავაზებების გარეშე"
                  : "No active offers"}
              </option>
            </select>

            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value as BusinessSort);
                setPage(1);
              }}
              aria-label={isGeorgian ? "ბიზნესების დალაგება" : "Sort businesses"}
              className="premium-input px-4 py-3 font-semibold"
            >
              <option value="rating">
                {isGeorgian ? "ყველაზე მაღალი შეფასება" : "Highest rated"}
              </option>
              <option value="newest">{isGeorgian ? "უახლესი" : "Newest"}</option>
              <option value="alphabetical">
                {isGeorgian ? "ანბანის მიხედვით" : "Alphabetical"}
              </option>
            </select>
          </FilterBar>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-body">
              {filteredBusinesses.length}{" "}
              {isGeorgian
                ? "ბიზნესი"
                : filteredBusinesses.length === 1
                ? "business"
                : "businesses"}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="premium-button-secondary min-h-11 px-5 py-2.5"
            >
              {t("offers.clearFilters")}
            </button>
          </div>

          {loading && (
            <LoadingState
              className="mt-6"
              title={{
                en: "Loading businesses...",
                ka: "ბიზნესები იტვირთება...",
              }}
              description={{
                en: "Checking approved local businesses.",
                ka: "მოწმდება დამტკიცებული ადგილობრივი ბიზნესები.",
              }}
            />
          )}

          {!loading && filteredBusinesses.length === 0 && (
            <div className="ui-card mt-6 rounded-3xl p-8 text-center">
              <h2 className="text-2xl font-semibold text-cream">
                {isGeorgian ? "ბიზნესები ვერ მოიძებნა" : "No businesses found"}
              </h2>
              <p className="mx-auto mt-2 max-w-lg leading-7 text-body">
                {isGeorgian
                  ? "სცადე ფილტრების გასუფთავება ან პირდაპირ შეთავაზებების დათვალიერება. ახალი დადასტურებული ბიზნესები აქ პილოტის ზრდასთან ერთად გამოჩნდება."
                  : "Try clearing filters or browsing offers directly. New verified businesses will appear here as the pilot grows."}
              </p>
              <Link
                href="/discover"
                className="premium-button mt-5 inline-flex px-6 py-3"
              >
                {t("common.browseOffers")}
              </Link>
            </div>
          )}

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {paginatedBusinesses.items.map((business) => {
              const rating = ratingSummaries[business.id];
              const activeOfferCount =
                activeOfferCountByBusiness[business.id] || 0;

              return (
                <Link
                  key={business.id}
                  href={`/businesses/${business.id}`}
                  className="premium-card rounded-3xl p-5 transition hover:-translate-y-1 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-moss text-2xl font-semibold text-cream">
                      {getBusinessInitials(business.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="break-words text-2xl font-semibold text-cream">
                          {business.name}
                        </h2>
                        <span className="rounded-full bg-well px-3 py-1 text-xs font-semibold uppercase tracking-wide text-mint">
                          {isGeorgian ? "დადასტურებული" : "Verified"}
                        </span>
                      </div>
                      <p className="mt-2 text-body">
                        {formatBusinessType(business.business_type, language) ||
                          (isGeorgian ? "კვების ბიზნესი" : "Food business")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-warning-soft p-4">
                      <p className="text-xs font-semibold text-warning">
                        {t("common.rating")}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-cream">
                        {getRatingLabel(rating, language)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-well p-4">
                      <p className="text-xs font-semibold text-mint">
                        {t("nav.offers")}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-cream">
                        {activeOfferCount}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-well p-4">
                      <p className="text-xs text-body">
                        {isGeorgian ? "რიგითი ID" : "Sort ID"}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-cream">
                        #{business.id}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 flex items-center gap-1.5 leading-7 text-body">
                    <MapPinIcon className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.8} />
                    {business.address || t("common.addressUnavailable")}
                  </p>

                  <span className="premium-button mt-5 inline-flex min-h-11 px-5 py-2.5">
                    {isGeorgian ? "ბიზნესის ნახვა" : "View business"}
                  </span>
                </Link>
              );
            })}
          </div>

          <Pagination
            className="mt-8"
            page={paginatedBusinesses.page}
            totalItems={filteredBusinesses.length}
            pageSize={BUSINESS_PAGE_SIZE}
            label={t("nav.businesses")}
            onPageChange={setPage}
          />
        </div>
      </section>
    </main>
  );
}
