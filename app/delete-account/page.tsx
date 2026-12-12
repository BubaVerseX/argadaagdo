import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SUPPORT_EMAIL } from "@/lib/legal/shared";
import { buildPageMetadata } from "@/lib/site";

// Account-deletion page for the store listings (Google Play asks for a web
// URL). A server component, so it reads without JavaScript. Facts, checked
// 12 Dec 2026, must match the real flow:
// - app: components/native/NativeSettings.tsx (Profile → Settings)
// - website: app/settings/page.tsx
// - confirm word "წაშლა" / "DELETE": lib/accountDeletion.ts
// - password, or for phone-only accounts an SMS sign-in within 15 minutes,
//   and the active-reservation checks: app/api/account/delete/route.ts
// - what is deleted / kept: the "delete-account" section of lib/legal/privacy.ts
export const metadata: Metadata = buildPageMetadata({
  title: "ანგარიშის წაშლა · Delete your account",
  description:
    "როგორ წაშალო „არ გადააგდოს“ ანგარიში აპში ან ვებსაიტზე და რა მონაცემები იშლება. How to delete your ArGadaagdo account and what happens to your data.",
  path: "/delete-account",
});

const appSteps = [
  "გახსენი აპი და გადადი „პროფილში“, შემდეგ — „პარამეტრებში“.",
  "დააჭირე „ანგარიშის წაშლა“.",
  "დასადასტურებლად ჩაწერე სიტყვა „წაშლა“ და შეიყვანე პაროლი.",
  "დააჭირე „სამუდამოდ წაშლა“.",
];

const deleted = [
  "ავტორიზაციის მონაცემები, ელფოსტა და პროფილი (მათ შორის სახელი, ფოტო და ტელეფონის ნომერი);",
  "თანხმობები, რჩეულები, Push-ტოკენები და შენი კომენტარები.",
];

const kept = [
  "შეკვეთებისა და გადახდების ჩანაწერები საბუღალტრო მიზნით 6 წელი ინახება, მაგრამ შენთან აღარ არის დაკავშირებული;",
  "ვარსკვლავებით შეფასებები ბიზნესის საშუალო ქულაში რჩება, შენი სახელის გარეშე;",
  "ბიზნეს ანგარიში: ბიზნესის პროფილი, ფოტოები, შაბლონები და შეთავაზებები აპიდან იშლება; მფლობელის სახელი, ტელეფონი, IBAN და რეესტრის ამონაწერი იშლება. კომპანიის იურიდიული დასახელება და საიდენტიფიკაციო კოდი შეკვეთების ჩანაწერებთან ერთად 6 წელი ინახება.",
];

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="ui-card mt-4 rounded-3xl p-5 sm:p-8">
      <h2 className="text-xl font-semibold text-cream sm:text-2xl">{title}</h2>
      <div className="mt-3 grid gap-3 text-sm leading-7 text-body sm:text-base">{children}</div>
    </section>
  );
}

export default function DeleteAccountPage() {
  return (
    <main className="app-shell theme-web">
      <Navbar variant="web" />

      <section className="px-4 py-6 sm:px-6 sm:py-10 md:px-12 md:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="premium-surface rounded-3xl p-5 sm:p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-mint sm:text-sm">
              ანგარიში
            </p>
            <h1 className="mt-3 break-words text-3xl font-semibold sm:text-4xl">
              ანგარიშის წაშლა
            </h1>
            <p className="mt-4 text-sm leading-7 text-body sm:text-lg sm:leading-8">
              „არ გადააგდოს“ ანგარიშის წაშლა ნებისმიერ დროს შეგიძლია, თავად, აპში ან
              ვებსაიტზე. წაშლა სამუდამოა და მისი გაუქმება შეუძლებელია.
            </p>
          </div>

          <Card title="აპში">
            <ol className="list-decimal grid gap-2 pl-5">
              {appSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p>
              ტელეფონით დარეგისტრირდი და პაროლი არ გაქვს? პაროლი არ დაგჭირდება, მაგრამ
              უსაფრთხოების მიზნით წაშლა შესაძლებელია SMS კოდით შესვლიდან 15 წუთის
              განმავლობაში. საჭიროების შემთხვევაში ჯერ გამოდი და SMS კოდით ხელახლა შედი.
            </p>
          </Card>

          <Card title="ვებსაიტზე">
            <p>
              შედი ანგარიშში argadaagdo.ge-ზე, გახსენი{" "}
              <Link href="/settings" className="font-semibold text-mint underline underline-offset-4">
                პარამეტრები
              </Link>{" "}
              და დააჭირე „ანგარიშის წაშლა“. დადასტურება ისეთივეა, როგორც აპში.
            </p>
          </Card>

          <Card title="წაშლამდე">
            <p>
              აქტიური ჯავშანი ჯერ წაიღე ან გააუქმე. ბიზნესმა ჯერ ყველა მიმდინარე ჯავშანი
              უნდა დაასრულოს ან მოაგვაროს.
            </p>
          </Card>

          <Card title="ანგარიშში ვერ შედიხარ?">
            <p>
              მოგვწერე{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-mint underline underline-offset-4"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              მისამართზე იმ ელფოსტიდან, რომელზეც ანგარიში გაქვს, თემით „ანგარიშის წაშლა“.
              ანგარიშს 10 სამუშაო დღეში წავშლით და ელფოსტით დაგიდასტურებთ.
            </p>
          </Card>

          <Card title="რა იშლება და რა რჩება">
            <p className="font-semibold text-cream">იშლება:</p>
            <ul className="list-disc grid gap-1 pl-5">
              {deleted.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="font-semibold text-cream">რჩება:</p>
            <ul className="list-disc grid gap-1 pl-5">
              {kept.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              დეტალები, მათ შორის მონაცემთა ბაზის ძველი ასლის შესახებ, იხილე{" "}
              <Link
                href="/privacy#delete-account"
                className="font-semibold text-mint underline underline-offset-4"
              >
                კონფიდენციალურობის პოლიტიკაში
              </Link>
              .
            </p>
          </Card>

          <section lang="en" className="ui-card mt-4 rounded-3xl p-5 sm:p-8">
            <h2 className="text-xl font-semibold text-cream sm:text-2xl">In English</h2>
            <div className="mt-3 grid gap-3 text-sm leading-7 text-body sm:text-base">
              <p>
                In the app: Profile → Settings → Delete account, type DELETE (or „წაშლა“ in
                Georgian), enter your password and tap &quot;Delete for good&quot;. Accounts
                created with a phone number need no password but must have signed in with an
                SMS code in the last 15 minutes. On the website: sign in, open Settings →
                Delete account. Pick up or cancel any active reservation first.
              </p>
              <p>
                Can&apos;t sign in? Email {SUPPORT_EMAIL} from your account&apos;s email address
                with the subject &quot;Delete my account&quot;; we delete it within 10 working
                days and confirm by email.
              </p>
              <p>
                Deleted: your sign-in, email, profile (name, photo, phone number), consents,
                favourites, push tokens and review comments. Kept for 6 years, no longer linked
                to you: order and payment records for accounting, and your star ratings in the
                business&apos;s average. See the{" "}
                <Link
                  href="/privacy?lang=en#delete-account"
                  className="font-semibold text-mint underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
}
