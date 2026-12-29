import { koreaToday } from "../lib/season";
import { PageLink } from "../context/NavContext";
import { Block, linkClass, PageHead, Table } from "./ui";

const EAC = "https://www.e-arrivalcard.go.kr";

const QUESTIONS = [
  ["I am staying in several places. Which address do I write?", "Your main one. If you have no main one, write the first place you will stay."],
  ["Can one person fill it in for the family?", "Yes, if you all arrive on the same day on the same flight."],
  ["I made a mistake. Can I change it?", "Yes, until you go through immigration. Use your card number or your email address on the same site."],
  ["I forgot to do it before landing.", "You can still fill it in after you land, online or on paper, as long as you do it before immigration."],
  ["I am leaving Korea and coming back. Do I need another one?", "Yes. Each card works for one entry."],
];

/** English only: see ENGLISH_ONLY in lib/route.ts. */
export default function ArrivalCardView() {
  const text = "max-w-2xl text-lg leading-relaxed";
  return (
    <article className="space-y-14 md:space-y-16">
      <PageHead title="How to fill in the Korea arrival card">
        <p>Most short-stay visitors to Korea hand in an arrival card. It is free. You can do it online from two days before you land, or on paper when you arrive.</p>
        <p className="text-base">Checked on 29 December 2026</p>
      </PageHead>

      {koreaToday() <= "2027-01-08" && (
        <section className="bg-mist p-6 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight">Landing on or before 6 January 2027? Use paper</h2>
          <p className={`mt-3 ${text}`}>The online system is down for maintenance from 14 December 2026 to 6 January 2027, Korean time. Fill in the paper card on the plane or at the airport before you reach immigration.</p>
          <p className={`mt-3 ${text}`}>If you land on 7 or 8 January, submit online once the site is back, or use paper. The dates may change, so check the official site before you fly.</p>
        </section>
      )}

      <Block title="Do you need one?">
        <Table head={["You have", "Arrival card"]} rows={[
          ["A valid K-ETA", "Not needed"],
          ["A Korean residence card", "Not needed"],
          ["A group electronic visa", "Not needed"],
          ["Visa-free entry without a K-ETA", "Needed"],
          ["A visa, and no residence card yet", "Needed"],
        ]} />
        <p className={`mt-5 ${text}`}>Visitors from the 22 countries and regions that can skip the K-ETA for now still need the arrival card. <PageLink page="travel" className="font-semibold text-sea underline underline-offset-4">See the list of countries</PageLink>.</p>
      </Block>

      <Block title="When to submit it online">
        <p className={text}>You can submit on your arrival day or the two days before it, counted in Korean time. If you land on 31 January, the form opens on 29 January.</p>
        <p className={`mt-3 ${text}`}>The card is valid for 72 hours after you submit it. If a delay takes you past that, fill in a new one.</p>
      </Block>

      <Block title="What to have ready">
        <ul className={`list-disc space-y-1 pl-5 ${text}`}>
          <li>Your passport</li>
          <li>An email address you can open while travelling</li>
          <li>Your arrival date and flight number</li>
          <li>Your departure date (the flight number is optional)</li>
          <li>The address and phone number of where you are staying</li>
          <li>Your occupation and the reason for your visit</li>
        </ul>
      </Block>

      <Block title="Step by step">
        <ol className={`list-decimal space-y-3 pl-6 ${text}`}>
          <li>Go to <a href={EAC} target="_blank" rel="noopener noreferrer" className="font-semibold text-sea underline underline-offset-4">www.e-arrivalcard.go.kr</a> and choose English.</li>
          <li>Choose the individual form, or the group form if you are travelling together.</li>
          <li>Upload a photo of your passport's photo page. The lines of letters and numbers at the bottom must be readable. Check the name and number it fills in.</li>
          <li>Enter your flight, your address in Korea and the reason for your visit.</li>
          <li>Submit. Your card number and its expiry time arrive by email.</li>
        </ol>
        <p className={`mt-5 ${text}`}>You do not have to print anything. The immigration officer sees your card on screen.</p>
      </Block>

      <Block title="Common questions">
        <dl className="border-t border-line">
          {QUESTIONS.map(([q, a]) => (
            <div key={q} className="border-b border-line py-5">
              <dt className="text-xl font-bold">{q}</dt>
              <dd className={`mt-1 ${text}`}>{a}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Do not pay for it">
        <p className={text}>Korea's immigration service warns about fake arrival card websites. The real address is <strong>www.e-arrivalcard.go.kr</strong> and the card is free. If a site asks for a card payment, close it.</p>
        <PageLink page="travel" className={`${linkClass} mt-4`}>What else to do before you fly</PageLink>
      </Block>

      <p className="text-soft">
        Sources: <a className="underline" href="https://www.immigration.go.kr/bbs/immigration_eng/229/478022/download.do" target="_blank" rel="noopener noreferrer">Korea Ministry of Justice (PDF)</a>,{" "}
        <a className="underline" href={EAC} target="_blank" rel="noopener noreferrer">e-Arrival card website</a>,{" "}
        <a className="underline" href="https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140627" target="_blank" rel="noopener noreferrer">VisitKorea</a>.
      </p>
    </article>
  );
}
