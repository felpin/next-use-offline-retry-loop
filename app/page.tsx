import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Home</h1>
      {/* /go redirects to another site. The router's fetch follows the redirect and fails CORS */}
      <Link href="/go">Go to example.com</Link>
    </main>
  );
}
