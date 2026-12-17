import Link from "next/link";
import { notFound } from "next/navigation";

const formatNumber = (number) => {
  return new Intl.NumberFormat("bn-BD", {
    maximumFractionDigits: 2,
  }).format(number);
};

const formatPrice = (number) => {
  return `${formatNumber(number)} টাকা`;
};

const Page = async ({ params }) => {
  const { id } = await params;

  let product;

  try {
    const res = await fetch(
      `https://openapi.programming-hero.com/api/bazardor/products/${id}`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error("Product fetch failed");
    }

    const result = await res.json();

    product = result.data || result.product || result;

    if (Array.isArray(product)) {
      product = product.find((item) => String(item.id) === String(id));
    }
  } catch (error) {
    console.error("Product fetch error:", error);

    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800">
            পণ্যের তথ্য পাওয়া যায়নি!
          </h2>

          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg bg-green-700 px-5 py-2 text-white"
          >
            সব পণ্য দেখুন
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const markets = product.markets || [];

  // Market Price Calculation
  const minPrices = markets.map((market) => market.min);
  const maxPrices = markets.map((market) => market.max);

  const lowestPrice = minPrices.length ? Math.min(...minPrices) : 0;

  const highestPrice = maxPrices.length ? Math.max(...maxPrices) : 0;

  const averagePrice = markets.length
    ? markets.reduce(
        (total, market) => total + (market.min + market.max) / 2,
        0,
      ) / markets.length
    : 0;

  const isUp = product.change?.dir === "up";

  // Dynamic Category URL
  const categoryLink = `/category/${product.category}`;

  // Price History
  const priceHistory = [
    {
      title: "গতকালের দাম",
      price: product.yesterday,
      description: "গতকালের বাজার মূল্য",
    },
    {
      title: "গত সপ্তাহের দাম",
      price: product.lastWeek,
      description: "গত সপ্তাহের বাজার মূল্য",
    },
    {
      title: "গত মাসের দাম",
      price: product.lastMonth,
      description: "গত মাসের বাজার মূল্য",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f6f2] py-6 sm:py-8">
      <main className="mx-auto w-full max-w-5xl px-3 sm:px-5">
        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="transition hover:text-green-700">
            হোম
          </Link>

          <span>/</span>

          {/* Category Link */}
          <Link
            href={categoryLink}
            className="font-medium text-gray-600 transition hover:text-green-700 hover:underline"
          >
            {product.categoryNameBn}
          </Link>

          <span>/</span>

          <span className="font-semibold text-gray-900">{product.nameBn}</span>
        </div>

        {/* Product Information */}
        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#f0f7f2] text-4xl sm:h-20 sm:w-20 sm:text-5xl">
                {product.image || product.categoryIcon}
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {product.nameBn}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  {product.categoryNameBn} · প্রতি {product.unit}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {/* Clickable Category Badge */}
                  <Link
                    href={categoryLink}
                    className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 transition hover:bg-green-100"
                  >
                    {product.categoryNameBn}
                  </Link>

                  <span className="text-xs text-gray-400">বাজারদর আপডেট</span>
                </div>
              </div>
            </div>

            {/* Today's Price */}
            <div className="rounded-xl border border-green-100 bg-[#f0f8f2] px-6 py-4 text-center sm:min-w-40">
              <p className="text-sm text-gray-500">আজকের দাম</p>

              <h2 className="mt-1 text-3xl font-bold text-green-700">
                {formatNumber(product.today)}
              </h2>

              <p className="text-xs text-gray-500">টাকা / {product.unit}</p>

              <p
                className={`mt-2 text-sm font-semibold ${
                  isUp ? "text-red-500" : "text-green-600"
                }`}
              >
                {isUp ? "▲" : "▼"} {formatNumber(product.change?.pct || 0)}%
              </p>
            </div>
          </div>
        </section>

        {/* Price History */}
        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-900">দামের ইতিহাস</h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {priceHistory.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 bg-[#fbfdfb] p-4"
              >
                <p className="text-sm text-gray-500">{item.title}</p>

                <h3 className="mt-2 text-2xl font-bold text-gray-800">
                  {formatPrice(item.price)}
                </h3>

                <p className="mt-1 text-xs text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Price Summary */}
        <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            দামের সারসংক্ষেপ
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Lowest Price */}
            <div className="rounded-xl border border-gray-200 bg-[#fbfdfb] p-4">
              <p className="text-sm text-gray-500">সর্বনিম্ন দাম</p>

              <h3 className="mt-1 text-2xl font-bold text-green-600">
                {formatPrice(lowestPrice)}
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                সবচেয়ে কম দামের বাজার
              </p>
            </div>

            {/* Highest Price */}
            <div className="rounded-xl border border-gray-200 bg-[#fbfdfb] p-4">
              <p className="text-sm text-gray-500">সর্বোচ্চ দাম</p>

              <h3 className="mt-1 text-2xl font-bold text-red-500">
                {formatPrice(highestPrice)}
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                সবচেয়ে বেশি দামের বাজার
              </p>
            </div>

            {/* Average Price */}
            <div className="rounded-xl border border-gray-200 bg-[#fbfdfb] p-4">
              <p className="text-sm text-gray-500">গড় দাম</p>

              <h3 className="mt-1 text-2xl font-bold text-green-600">
                {formatPrice(averagePrice)}
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                প্রতি {product.unit}-এর হিসাবে
              </p>
            </div>
          </div>
        </section>

        {/* Market Wise Price */}
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                বাজারভিত্তিক আজকের দাম
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                বিভিন্ন বাজারের পণ্যের মূল্য তুলনা করুন।
              </p>
            </div>

            <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              মোট {formatNumber(markets.length)} টি বাজার
            </span>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead className="bg-[#f8faf8]">
                <tr className="text-sm text-gray-500">
                  <th className="px-4 py-4 font-semibold">বাজার</th>

                  <th className="px-4 py-4 font-semibold">বিভাগ</th>

                  <th className="px-4 py-4 text-right font-semibold">
                    সর্বনিম্ন
                  </th>

                  <th className="px-4 py-4 text-right font-semibold">
                    সর্বোচ্চ
                  </th>

                  <th className="px-4 py-4 text-right font-semibold">গড়</th>
                </tr>
              </thead>

              <tbody>
                {markets.map((market, index) => {
                  const marketAverage = (market.min + market.max) / 2;

                  return (
                    <tr
                      key={`${market.market}-${index}`}
                      className={`border-t border-gray-100 text-sm transition hover:bg-green-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-[#f3f7f4]"
                      }`}
                    >
                      <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                        {market.market}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-gray-500">
                        {market.division}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-right font-medium text-green-700">
                        {formatPrice(market.min)}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-right font-medium text-red-500">
                        {formatPrice(market.max)}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-right font-semibold text-gray-800">
                        {formatPrice(marketAverage)}
                      </td>
                    </tr>
                  );
                })}

                {markets.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      কোনো বাজারের তথ্য পাওয়া যায়নি।
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-6 text-gray-400">
            * বাজারভিত্তিক সর্বনিম্ন ও সর্বোচ্চ দামের তথ্য API থেকে সংগ্রহ করা
            হয়েছে।
          </p>
        </section>
      </main>
    </div>
  );
};

export default Page;
