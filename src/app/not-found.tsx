import Link from "next/link";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found." />
      <div className="container-x py-16"><Link href="/" className="btn btn-dark">Return home</Link></div>
    </>
  );
}
