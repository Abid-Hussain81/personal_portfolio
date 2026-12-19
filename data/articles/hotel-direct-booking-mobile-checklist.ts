import type { BlogPost } from "@/data/blog";

export const hotelDirectBookingMobileChecklist: BlogPost = {
  id: "hotel-direct-booking-mobile-checklist",
  slug: "hotel-direct-booking-mobile-checklist",
  title: "Hotel website traffic but no bookings? 5 mobile checks",
  excerpt: "Getting Book Now clicks but few direct bookings? Test your hotel website on a phone to spot lost dates, hidden room restrictions, price changes and tracking gaps.",
  content: "Start with your booking engine’s reservation report. If it shows confirmed website bookings that your analytics dashboard missed, investigate tracking first. If both show few bookings, take a phone and follow one stay from the room page to checkout. Write down the first point where the guest has to start over or can’t continue.",
  category: "Direct bookings",
  date: "2026-12-19T16:11:00+05:00",
  readTime: "5 min read",
  featured: false,
  image: "/blog/covers/hotel-direct-booking-mobile-checklist.png",
  imageAlt: "A guest selects 18–21 April for two adults on the hotel website, but the booking engine asks for dates again.",
  author: "Abid Hussain",
  published: true,
  sections: [
    {
      heading: "1. Check what your Book Now clicks actually measure",
      paragraphs: [
        "For this direct booking checklist, pick a recent week. Count reservations guests made through your website that week, using the booking date rather than the arrival date. Separate phone bookings, online travel agencies (OTAs), test stays and cancellations. Compare the same period and time zone in your analytics report.",
        "A click tells you someone tried to open the booking engine. The same person might tap twice. If you track only the button, you can’t tell from that event whether a reservation followed.",
      ],
      items: [
        "Bookings appear in the reservation report but analytics shows none. Ask whether the confirmation page records a completed booking. If checkout opens on a different domain, ask who manages tracking across both sites.",
        "People visit room pages but rarely tap Book Now. Start the next check on the most visited room page. A blog visit or a visit to the restaurant menu tells you little about demand for rooms.",
        "People open the booking engine but rarely finish. Check dates, room restrictions and the final price before considering a redesign.",
      ],
      links: [
        { label: "Google Analytics guidance on tracking visits across domains", href: "https://support.google.com/analytics/answer/10071811?hl=en" },
      ],
    },
    {
      heading: "2. Follow one room and two dates into the booking engine",
      paragraphs: [
        "Ask reception for a room and a two-night stay they can sell directly to two adults. Open that room’s page on your phone in a private tab. After looking at the photos, can you find the booking button without going back to the homepage? Check whether a chat bubble or cookie banner covers it.",
        "If the website collects dates and guest numbers, enter them. Tap Book Now and compare the next screen with your selection. Repeat the search directly in the booking engine in a fresh tab. If the direct search works but the room page loses your dates, send both starting points to your website team.",
        "A basic link can legitimately open a blank calendar. Cloudbeds, for example, distinguishes a standard link from a link that carries dates and guests. If your provider can’t accept those choices from your site, ask for them once, in the booking engine.",
      ],
      links: [
        { label: "Cloudbeds guidance on booking links with preselected dates", href: "https://myfrontdesk.cloudbeds.com/hc/en-us/articles/52668171875739-Booking-Engine-Settings-FAQ" },
        { label: "How I connect hotel websites to booking engines", href: "/services/booking-engine-integration" },
      ],
    },
    {
      heading: "3. Find out why a room appears sold out",
      paragraphs: [
        "Keep the arrival date and guest count fixed. Change only the departure date. If a two-night stay works and a one-night stay doesn’t, ask your reservations team about minimum stays and departure restrictions. An empty room on the property calendar can still be unavailable for a particular stay.",
        "I’ve worked on hotel details and live availability checks before checkout. One distinction I look for is whether the system actually finished checking. A guest who gets a temporary error should be able to retry the same search. A guest who hits a minimum stay needs to know how many nights to select.",
        "Try this in my sample booking demo. Keep check-in on 18 April 2027. With checkout on 21 April, you’ll see two rooms. Go back and change checkout to 23 April. Only the Terrace suite remains. Extend to 24 April and neither room is available. The extra night now includes 23 April, when both sample rooms are reserved.",
      ],
      links: [
        { label: "Try the dates in the sample hotel booking demo", href: "/#booking-demo" },
        { label: "How Cloudbeds displays stay and arrival restrictions", href: "https://myfrontdesk.cloudbeds.com/hc/en-us/articles/48880044030107-Booking-Engine-Plus-Calendar-Restriction-Indicators-and-Tooltips" },
        { label: "My frontend role on FerienDeals.ch", href: "/projects#hotel-details-and-availability" },
      ],
    },
    {
      heading: "4. Compare the full stay price before payment",
      paragraphs: [
        "Take a screenshot when you pick a rate. On the final review screen, check the room, dates, guests, currency, meals and cancellation terms against it. A prepaid rate and a refundable rate can look nearly identical on a small screen.",
        "Suppose a room is listed at €120 per night for two nights and the final total is €252. The first €240 is easy to explain. Can the guest see what accounts for the other €12? Look for an itemized charge, a selected extra or a changed rate. Check how much is due now and how much is due at the hotel.",
        "If the supplier has changed the price, the guest should see the revised total and be able to choose another rate without losing the dates.",
      ],
      links: [
        { label: "How room rates and availability are rechecked before checkout", href: "/blog/hotel-booking-price-recheck" },
      ],
    },
    {
      heading: "5. Match the confirmation to the reservation",
      paragraphs: [
        "Stop before submitting a real reservation. Ask your provider to run the final step with you in its test environment. On a phone, check that the keyboard doesn’t hide the submit button and that a missing field is easy to find and correct.",
        "For a confirmed test stay, compare the reference, room, dates and total on the confirmation screen, in the email and in the reservation record. If the screen shows a pending request, can the guest tell how to get an update without submitting it again?",
        "If the reservation exists but the email is missing, give the provider the test reference and time. If all three agree, ask which report should show the completed booking. Test reservations may be excluded from live analytics.",
      ],
    },
    {
      heading: "What to send your developer or booking provider",
      paragraphs: [
        "Here’s a sample report you can adapt. Include the public room page and the time of the test. Remove names, payment details and private booking links from anything you share.",
        "“On an iPhone in Safari, I opened the Garden Double page and selected 18–21 April for two adults. After I tapped Book Now, the calendar was blank. When I entered the same dates directly in the booking engine, the room was available. Can you check what the button sends and whether the engine accepts those dates?”",
        "Once the change is ready, repeat the original test and then try a different stay. That second test catches a link that always opens the same dates, even when the guest selects new ones.",
      ],
    },
  ],
  faqs: [
    {
      question: "Should I replace my hotel booking engine if direct bookings are low?",
      answer: "First try the same stay directly in the engine and through your website. If only the website route fails, check the link or widget. If both fail, ask the provider to review inventory, restrictions and the exact step that failed before comparing replacements.",
    },
    {
      question: "What if all five checks pass but guests still book through an OTA?",
      answer: "Compare your direct offer with the online travel agency’s offer for the same stay. Check the total, cancellation deadline, included extras and payment timing. Ask recent guests who called reception what they needed to clarify before booking. Their answers can reveal details missing from the room page.",
    },
  ],
};
