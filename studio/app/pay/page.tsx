import PayForm from "@/components/PayForm";

export const metadata = { title: "Pay — Ju Ju" };

export default async function PayPage({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string; description?: string }>;
}) {
  const { amount, description } = await searchParams;
  return <PayForm initialAmount={amount} initialDescription={description} />;
}
