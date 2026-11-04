import Link from "next/link";
import { prisma } from "@/lib/prisma";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { accounts: true, creditCards: true },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy">Users ({users.length})</h1>

      {/* Mobile: stacked cards */}
      <div className="mt-6 space-y-3 md:hidden">
        {users.map((u) => (
          <div key={u.id} className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-text truncate">{u.name}</p>
                <p className="text-xs text-text-secondary mt-0.5 truncate">{u.email}</p>
              </div>
              <Link
                href={`/admin/users/${u.id}`}
                className="shrink-0 text-sm text-primary font-medium hover:underline"
              >
                Manage
              </Link>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-text-secondary">
              <span>
                {u.accounts.length} account{u.accounts.length !== 1 ? "s" : ""}, {u.creditCards.length} card
                {u.creditCards.length !== 1 ? "s" : ""}
              </span>
              <span>{formatDate(u.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop/tablet: table */}
      <div className="mt-6 hidden md:block bg-surface border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-page text-text-secondary text-xs uppercase tracking-wide">
            <tr>
              <th className="text-left px-5 py-3 font-semibold">Name</th>
              <th className="text-left px-5 py-3 font-semibold">Email</th>
              <th className="text-left px-5 py-3 font-semibold">Accounts</th>
              <th className="text-left px-5 py-3 font-semibold">Joined</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="px-5 py-4 text-text">{u.name}</td>
                <td className="px-5 py-4 text-text-secondary">{u.email}</td>
                <td className="px-5 py-4 text-text-secondary">
                  {u.accounts.length} account{u.accounts.length !== 1 ? "s" : ""}, {u.creditCards.length} card
                  {u.creditCards.length !== 1 ? "s" : ""}
                </td>
                <td className="px-5 py-4 text-text-secondary">{formatDate(u.createdAt)}</td>
                <td className="px-5 py-4 text-right">
                  <Link href={`/admin/users/${u.id}`} className="text-primary font-medium hover:underline">
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
