import { Block, Facts, Table } from "./ui";

const FESTIVAL = "https://www.narafestival.com/01_icenara/";

/** Extra detail for the Hwacheon page. English only until it is translated. */
export default function HwacheonGuide() {
  const text = "max-w-2xl text-lg leading-relaxed";
  return (
    <>
      <Block title="What it costs">
        <p className={text}>Entry to the festival is free. You pay only for what you do. Bring your passport: with a foreign passport, fishing costs 20,000 won instead of 25,000.</p>
        <div className="mt-6">
          <Table head={["Activity", "Middle school age and up", "Foreign passport", "Vouchers you get back"]} rows={[
            ["Ice fishing, day or night", "25,000 won", "20,000 won", "15,000 won"],
            ["Catching fish by hand (age 14 and over)", "25,000 won", "20,000 won", "15,000 won"],
            ["Indoor ice sculptures", "15,000 won", "12,000 won", "10,000 won"],
            ["Ice sled, one seat, 60 minutes", "5,000 won", "5,000 won", "3,000 won"],
            ["Having one fish grilled or sliced raw", "3,000 won", "3,000 won", "None"],
          ]} />
        </div>
        <p className={`mt-5 ${text}`}>Children below primary school age fish free with an adult.</p>
        <p className={`mt-3 ${text}`}>Spend the vouchers before you leave town. Some are for the farm produce stalls and some work in most restaurants and shops in Hwacheon. They do not pay for other festival activities.</p>
      </Block>

      <Block title="Booked ticket or ticket on the day?">
        <p className={text}>There are two separate fishing areas. If you cannot book, go on a weekday or arrive early.</p>
        <div className="mt-6">
          <Facts rows={[
            ["Upstream, booked online", <>Holds up to 5,400 people. Korean media say <a className="underline" href="https://www.telltrip.com/festival/2027-hwacheon-sancheoneo-festival-launch/" target="_blank" rel="noopener noreferrer">booking opens on 31 December 2026 at 3 pm</a> through Woori Bank's 2TM service. We have not checked whether it accepts foreign cards. Collect your ticket at the site on the day. Places left over are sold there too.</>],
            ["Downstream, tickets on the day", "Holds up to 8,000 people, first come, first served. At weekends it often sells out in the morning."],
            ["Weekdays", "Ticket desk 8:30 am to 5 pm. Fishing 9 am to 6 pm."],
            ["Weekends", "Ticket desk 7 am to 5 pm. Fishing 8:30 am to 6 pm."],
          ]} />
        </div>
        <p className={`mt-5 ${text}`}>Opening times change with the ice, so check the festival site the day before.</p>
        <p className={`mt-3 ${text}`}><strong>About the foreigners' fishing area.</strong> For 2027 the festival's Korean page describes it as an area for foreign groups who come with a travel agency. If you are travelling on your own, plan on the normal fishing areas. Call 1330 to ask in English.</p>
      </Block>

      <Block title="Rules at the ice">
        <ul className={`list-disc space-y-2 pl-5 ${text}`}>
          <li>You can take home four fish per paid ticket in the normal fishing areas.</li>
          <li>Use artificial lures only. Live bait is banned.</li>
          <li>Leave food, cool boxes and tents outside the fishing area. Staff at the entrance have bags for your fish.</li>
          <li>Bring a rod, a small stool and very warm boots. The festival also lists fishing shops on site, but we have not seen their prices.</li>
        </ul>
      </Block>

      <Block title="Catching fish by hand">
        <p className={text}>Sessions start every hour from 10 am to 4 pm, and sign-up closes 20 minutes before. You get a T-shirt and shorts, then up to three minutes barefoot in the water with about 50 other people. A foot bath and a sauna are there to warm you up afterwards.</p>
      </Block>

      <Block title="Bus times">
        <Facts rows={[
          ["Dong Seoul to Hwacheon", "14,400 won, just under 3 hours. First bus 6:45 am, last bus 6:10 pm."],
          ["Chuncheon to Hwacheon", "5,800 won, every 30 to 60 minutes. First bus 7 am, last bus 9 pm."],
          ["Going back", "The last bus to Dong Seoul Terminal and the last bus to Chuncheon both leave Hwacheon at 9 pm. Check the time again when you arrive."],
          ["Weekend shuttle", "Runs around the town every 20 minutes from 9 am to 6 pm. It does not go to Seoul or Chuncheon."],
        ]} />
      </Block>

      <Block title="A weekday plan from Seoul">
        <Facts rows={[
          ["6:45 am", "First bus from Dong Seoul Terminal"],
          ["About 9:40 am", "Arrive, walk to the ticket desk and show your passport"],
          ["10 am to 1 pm", "Ice fishing"],
          ["1 pm", "Take your fish to the grill. It needs 15 to 20 minutes"],
          ["2:30 pm", "Ice sleds, or the 3 pm hand-fishing session"],
          ["4:30 pm", "Indoor ice sculptures, then spend your vouchers"],
          ["Evening", "Bus back to Seoul, about 2 hours 35 minutes"],
        ]} />
        <p className={`mt-5 ${text}`}>With a foreign passport, one adult spends about 51,800 won on the return bus, ice fishing and one grilled fish, and gets 15,000 won of that back in vouchers.</p>
      </Block>

      <Block title="Staying the night">
        <p className={text}>Night fishing runs from 7 pm to 9 pm, and the last bus also leaves at 9 pm. Stay over if you want to do the whole session.</p>
        <p className={`mt-3 ${text}`}>Guests at registered Hwacheon lodgings can fish free. A receipt under 100,000 won gives one ticket, 100,000 won or more gives up to two, and 150,000 won or more gives up to three. At weekends the free ticket covers night fishing only, and no vouchers come with free tickets.</p>
        <p className={`mt-3 ${text}`}>Bring the paper receipt and your passport. A booking shown on your phone is not accepted, but the information centre at the festival can give you a certificate.</p>
        <p className="mt-6 text-soft">Prices, rules and bus times are from the <a className="underline" href={FESTIVAL} target="_blank" rel="noopener noreferrer">festival's official 2027 pages (Korean)</a>, checked on 29 December 2026.</p>
      </Block>
    </>
  );
}
