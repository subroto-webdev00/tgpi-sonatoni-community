"use client";

import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";


import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  HeartIcon,
  LockIcon,
  ReceiptIcon,
  UserIcon,
  WalletIcon,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import type { Donation as DonationRow, Expense, FinanceSummary } from "@/lib/db/finance";

const darkCard =
  "!rounded-none border border-[#493044] bg-[#17151F] text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:border-[#D946A5] hover:shadow-[0_0_22px_rgba(217,70,165,0.12)]";

const taka = (value: number) =>
  `৳ ${value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

const shortDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB");
};

function LedgerCard({
  title,
  icon,
  tone,
  empty,
  rows,
}: {
  title: string;
  icon: React.ReactNode;
  tone: "gold" | "purple";
  empty: string;
  rows: { key: number; date: string; label: string; amount: number }[];
}) {
  const { locale } = useLanguage();
  const c = home.donation;

  return (
    <Card className={`group h-full p-5 sm:p-6 ${darkCard}`}>
      <div className="flex items-center gap-3">
        <IconBadge tone={tone}>{icon}</IconBadge>
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>
      {rows.length === 0 ? (
        <p className="mt-5 rounded-none border border-dashed border-[#493044] px-4 py-6 text-center text-sm text-gray-400">
          {empty}
        </p>
      ) : (
        <table className="mt-5 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400">
              <th className="py-2 pr-2 font-medium">{c.columns.date[locale]}</th>
              <th className="px-2 py-2 font-medium">{c.columns.description[locale]}</th>
              <th className="py-2 pl-2 text-right font-medium">{c.columns.amount[locale]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-white/10 text-gray-200 last:border-0">
                <td className="py-2.5 pr-2 whitespace-nowrap">{shortDate(row.date)}</td>
                <td className="px-2 py-2.5">{row.label}</td>
                <td className="py-2.5 pl-2 text-right font-semibold text-white">
                  {taka(row.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}

export function Donation({
  unlocked,
  data,
  signedIn = false,
}: {
  unlocked: boolean;
  signedIn?: boolean;
  data: {
    summary: FinanceSummary;
    donations: DonationRow[];
    expenses: Expense[];
  } | null;
}) {
  const { locale } = useLanguage();
  const c = home.donation;

  /* The public website always shows the guest view. The transparency
     figures appear only in the registered member dashboard. */
  const summary = data?.summary ?? {
    donationTotal: 0,
    expenseTotal: 0,
    balance: 0,
  };
  const donations = data?.donations ?? [];
  const expenses = data?.expenses ?? [];
  const statIcons = [<HeartIcon key="a" />, <ArrowUpIcon key="b" />, <WalletIcon key="c" />];
  const values = [summary.donationTotal, summary.expenseTotal, summary.balance];
  const hasData = summary.donationTotal > 0 || summary.expenseTotal > 0;
  const proofs = expenses.flatMap((expense) => expense.proofs).slice(0, 6);

  return (
    <section
      id="donation"
      className="relative isolate overflow-hidden bg-[#0C0A12] py-12 md:py-16"
    >
      {/* Ambient Pink and Purple Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-24 size-[420px] rounded-full bg-[#A51C70]/20 blur-[120px]" />
        <div className="absolute -right-32 top-[35%] size-[400px] rounded-full bg-[#6D287B]/20 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 size-[300px] rounded-full bg-[#C02678]/10 blur-[110px]" />
      </div>

      <Container className="relative">
        {/* Section Heading */}
        <header className="relative mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-pink-400/70" />

            <span className="border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-sm font-semibold text-pink-300">
              {c.eyebrow[locale]}
            </span>

            <span className="h-px w-10 bg-pink-400/70" />
          </div>

          <h2 className="text-[2.125rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.875rem] md:text-[3.625rem]">
            {unlocked ? (
              <>
                {c.titleFirst[locale]}{" "}
                <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {c.titleHighlight[locale]}
                </span>
              </>
            ) : (
              <>
                <span className="text-white">{c.donateTitleFirst[locale]}</span>
                <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {c.donateTitleHighlight[locale]}
                </span>
              </>
            )}
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white md:text-base">
            {unlocked ? c.description[locale] : c.donateDescription[locale]}
          </p>
        </header>

        {/* Donation methods + CTA */}
        <Reveal
          id="donation-methods"
          className="mb-10 scroll-mt-24 rounded-none border border-[#493044] bg-[#17151F] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)] sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">{c.methodsTitle[locale]}</h3>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {c.methods.map((method) => (
              <div
                key={method.key}
                className="border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
              >
                <p className="font-semibold text-pink-400">{method.title[locale]}</p>
                {method.key === "mobile" ? (
                  <ul className="mt-2 space-y-2">
                    {c.mobileProviders.map((provider) => (
                      <li
                        key={provider.key}
                        className="flex items-center justify-between gap-2 border border-pink-400/20 bg-[#0C0A12] px-3 py-2"
                      >
                        <span className="text-sm font-semibold text-white">
                          {provider.name[locale]}
                        </span>
                        <a
                          href={`tel:${provider.number}`}
                          className="text-sm font-semibold text-white transition-colors hover:text-pink-300"
                          lang="en"
                        >
                          {provider.number}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : method.key === "direct" ? (
                  <div className="mt-2 border border-pink-400/20 bg-[#0C0A12] px-3 py-2">
                    <p className="text-xs text-gray-300">
                      {c.directContactLabel[locale]}
                    </p>
                    <a
                      href={`tel:${c.directContactNumber}`}
                      className="mt-0.5 inline-block text-sm font-semibold text-white transition-colors hover:text-pink-300"
                      lang="en"
                    >
                      {c.directContactNumber}
                    </a>
                  </div>
                ) : (
                  <p className="mt-0.5 text-sm text-gray-400">
                    {c.methodPending[locale]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {unlocked ? (
          <>
            {!hasData && (
              <Reveal className="mb-8">
                <p className="rounded-none border border-[#493044] bg-[#17151F] px-4 py-3 text-center text-sm text-pink-300">
                  {locale === "bn"
                    ? "এখনো কোনো অনুদান বা খরচ নথিভুক্ত হয়নি। হিসাব যোগ হলে এখানে দেখা যাবে।"
                    : "No donation or expense has been recorded yet. Figures will appear here once added."}
                </p>
              </Reveal>
            )}

            {/* Totals — calculated from the database */}
            <div className="grid gap-4 md:grid-cols-3">
              {c.stats.map((stat, index) => (
                <Reveal key={stat.key} delay={index * 100} className="h-full">
                  <Card className={`group h-full p-6 ${darkCard}`}>
                    <div className="flex items-center justify-between gap-3">
                      <IconBadge tone={index === 2 ? "purple" : "gold"}>{statIcons[index]}</IconBadge>
                      <span className="rounded-pill border border-pink-400/30 bg-pink-500/10 px-2.5 py-0.5 text-xs font-semibold text-pink-300">
                        {c.unlockedBadge[locale]}
                      </span>
                    </div>
                    <p className="mt-4 text-gray-400">{stat.label[locale]}</p>
                    <p className="mt-1 text-3xl font-bold text-white" lang="en">
                      {hasData ? taka(values[index]) : "—"}
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      {hasData
                        ? locale === "bn"
                          ? "ডেটাবেস থেকে হিসাব করা"
                          : "Calculated from records"
                        : c.pendingValue[locale]}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>

            {/* Income & expense details */}
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <LedgerCard
                title={c.income[locale]}
                icon={<ArrowDownIcon />}
                tone="gold"
                empty={
                  locale === "bn" ? "এখনো কোনো অনুদান নেই।" : "No donations recorded yet."
                }
                rows={donations.map((donation) => ({
                  key: donation.id,
                  date: donation.donatedOn,
                  label: donation.donor || donation.method || "—",
                  amount: donation.amount,
                }))}
              />
            </Reveal>
            <Reveal delay={120}>
              <LedgerCard
                title={c.expense[locale]}
                icon={<ArrowUpIcon />}
                tone="purple"
                empty={locale === "bn" ? "এখনো কোনো খরচ নেই।" : "No expenses recorded yet."}
                rows={expenses.map((expense) => ({
                  key: expense.id,
                  date: expense.spentOn,
                  label: expense.title,
                  amount: expense.amount,
                }))}
              />
            </Reveal>
          </div>

            {/* Receipts & proof */}
            <Reveal className="mt-12">
              <h3 className="mb-4 text-lg font-bold text-white sm:text-xl">{c.receipts[locale]}</h3>
              {proofs.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-none border border-dashed border-[#493044] bg-[#17151F] px-6 py-8 text-center">
                  <span className="text-3xl text-pink-400">
                    <ReceiptIcon />
                  </span>
                  <p className="text-sm text-gray-400">{c.receiptPlaceholder[locale]}</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-3">
                  {proofs.map((url) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group overflow-hidden rounded-none border border-[#493044] bg-[#17151F]"
                    >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={c.receipts[locale]}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
          </>
        ) : (
          <Reveal className="rounded-none border border-[#493044] bg-[#17151F] p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.15)] sm:p-10">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#A51C70]/25 text-2xl text-pink-400">
              <LockIcon />
            </span>
            <div className="mt-5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-pink-400/60 sm:w-12" />
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                {c.lockedTitleFirst[locale]}{" "}
                <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {c.lockedTitleHighlight[locale]}
                </span>
              </h3>
              <span className="h-px w-8 bg-pink-400/60 sm:w-12" />
            </div>
            <div className="mx-auto mt-3 h-[2px] w-20 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
            <p className="mx-auto mt-3 max-w-xl text-gray-300">{c.lockedNote[locale]}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {signedIn ? (
                <CommunityActionFrame><Button href="/member" size="lg" className={communityActionClass}>
                  <UserIcon className="size-5" />
                  {locale === "bn" ? "আপনার ড্যাশবোর্ডে যান" : "Go to your dashboard"}
                </Button></CommunityActionFrame>
              ) : (
                <>
                  <CommunityActionFrame><Button href="#join-form" size="lg" className={communityActionClass}>
                    <UserIcon className="size-5" />
                    {c.lockedCta[locale]}
                  </Button></CommunityActionFrame>
                  <CommunityActionFrame><Button href="/login" variant="secondary" size="lg" className={communityActionClass}>
                    <LockIcon className="size-5" />
                    {c.lockedLogin[locale]}
                  </Button></CommunityActionFrame>
                </>
              )}
            </div>
            <p className="mt-4 text-sm text-gray-500">{c.lockedFooter[locale]}</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
