import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { sitePath } from "@/lib/paths";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found">
        <p className="section-kicker section-kicker--dark">404 / Record not found</p>
        <h1>This sheet is missing from the drawer.</h1>
        <p>The requested archive record does not exist or has moved.</p>
        <a className="button button--primary" href={sitePath("/#archive")}>Return to the archive</a>
      </main>
      <SiteFooter />
    </>
  );
}
